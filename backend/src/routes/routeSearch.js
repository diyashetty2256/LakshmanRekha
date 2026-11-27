const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { pool } = require('../db');

const costingMap = { walk: 'pedestrian', bike: 'bicycle', car: 'auto' };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function geocode(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers: { 'User-Agent': 'SafeRouteLakshmanRekha/1.0 (route planner)' } });
  if (!response.ok) throw new Error('OpenStreetMap geocoding is temporarily unavailable. Please try again.');
  const rows = await response.json();
  if (!rows.length) throw new Error(`Could not find location: ${query}`);
  return { lat: Number(rows[0].lat), lon: Number(rows[0].lon), label: rows[0].display_name };
}

function decodePolyline6(encoded) {
  let index = 0, lat = 0, lon = 0;
  const coordinates = [];
  while (index < encoded.length) {
    let result = 0, shift = 0, byte;
    do { byte = encoded.charCodeAt(index++) - 63; result |= (byte & 0x1f) << shift; shift += 5; } while (byte >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;
    result = 0; shift = 0;
    do { byte = encoded.charCodeAt(index++) - 63; result |= (byte & 0x1f) << shift; shift += 5; } while (byte >= 0x20);
    lon += result & 1 ? ~(result >> 1) : result >> 1;
    coordinates.push([lat / 1e6, lon / 1e6]);
  }
  return coordinates;
}

function normalizeTrip(trip, index) {
  const leg = trip?.legs?.[0];
  const summary = trip?.summary;
  if (!leg || !summary || !leg.shape) return null;
  const distanceKm = Number(summary.length);
  const durationMinutes = Math.max(1, Math.round(Number(summary.time) / 60));
  return {
    id: `route-${index + 1}`,
    name: index === 0 ? 'Suggested route' : `Alternative ${index}`,
    distanceKm,
    distance: `${distanceKm.toFixed(1)} km`,
    durationMinutes,
    duration: `${durationMinutes} min`,
    coordinates: decodePolyline6(leg.shape),
    safety: { status: 'unknown', score: null, reason: 'No verified, geolocated safety dataset is configured. This route cannot yet be labelled safe or unsafe.' },
    reason: 'Road route and travel-time estimate from OpenStreetMap routing data. Live traffic and verified safety conditions are not included.'
  };
}

router.post('/search', async (req, res) => {
  try {
    const { origin, destination, travelMode = 'walk' } = req.body || {};
    if (!origin?.trim() || !destination?.trim()) return res.status(400).json({ message: 'Enter both a starting point and destination.' });
    if (!costingMap[travelMode]) return res.status(400).json({ message: 'Choose walk, bike, or car.' });

    const start = await geocode(origin.trim());
    await sleep(1100); // Respect Nominatim's public-service usage policy.
    const end = await geocode(destination.trim());
    const response = await fetch('https://valhalla1.openstreetmap.de/route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'SafeRouteLakshmanRekha/1.0' },
      body: JSON.stringify({
        locations: [{ lat: start.lat, lon: start.lon }, { lat: end.lat, lon: end.lon }],
        costing: costingMap[travelMode], units: 'kilometers', alternates: 3,
        shape_format: 'polyline6', directions_options: { units: 'kilometers' }
      })
    });
    if (!response.ok) throw new Error('The routing service is temporarily unavailable. Please try again.');
    const data = await response.json();
    if (data.error || !data.trip?.legs?.length) throw new Error(data.error || 'No road route found for these locations and travel mode.');

    const trips = [data.trip, ...(Array.isArray(data.alternates) ? data.alternates.map((item) => item.trip || item) : [])];
    let routes = trips.map(normalizeTrip).filter(Boolean);
    // Remove duplicate alternatives returned by the routing provider.
    routes = routes.filter((route, index, all) => all.findIndex((other) => Math.abs(other.distanceKm - route.distanceKm) < 0.1 && Math.abs(other.durationMinutes - route.durationMinutes) < 2) === index);
    if (!routes.length) throw new Error('The routing service returned no usable road geometry.');

    const shortest = [...routes].sort((a, b) => a.distanceKm - b.distanceKm)[0];
    const fastest = [...routes].sort((a, b) => a.durationMinutes - b.durationMinutes)[0];
    routes = routes.map((route) => ({ ...route, name: route.id === shortest.id ? 'Shortest route' : route.id === fastest.id ? 'Fastest route' : 'Alternative route' }));
    const bearer = (req.headers.authorization || '').replace(/^Bearer\s+/, '');
    if (bearer) {
      try {
        const user = jwt.verify(bearer, process.env.JWT_SECRET);
        await pool.query('INSERT INTO route_searches(user_id,origin_label,destination_label,travel_mode,distance_km,duration_minutes) VALUES(?,?,?,?,?,?)', [user.id, start.label, end.label, travelMode, shortest.distanceKm, shortest.durationMinutes]);
      } catch (_) { /* Anonymous route search remains available. */ }
    }
    res.json({ origin: start, destination: end, travelMode, routes,
      notice: 'Routes use real OpenStreetMap road geometry and estimated travel times. Shortest and fastest are calculated from the returned alternatives. Safety status is UNKNOWN until verified location-based safety data is available.' });
  } catch (error) {
    res.status(502).json({ message: error.message || 'Route search failed. Please try again.' });
  }
});
module.exports = router;
