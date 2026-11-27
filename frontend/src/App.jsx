import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Admin from "./pages/Admin.jsx";
import Guardian from "./pages/Guardian.jsx";
import Home from "./pages/Home.jsx";
import Landing from "./pages/Landing.jsx";
import Live from "./pages/Live.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Report from "./pages/Report.jsx";
import RouteBreakdown from "./pages/RouteBreakdown.jsx";

export default function App() {
  return (
    <div className="app-shell min-h-screen bg-ink text-paper">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Navigate to="/app" replace />} />
          <Route path="/app" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/route/:id" element={<RouteBreakdown />} />
          <Route path="/report" element={<Report />} />
          <Route path="/guardian/:tripId" element={<Guardian />} />
          <Route path="/live/:token" element={<Live />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/app" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
