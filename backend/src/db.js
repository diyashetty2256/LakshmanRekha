const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const pool = mysql.createPool({host:process.env.DB_HOST||'localhost',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',database:process.env.DB_NAME||'saferoute_db',waitForConnections:true,connectionLimit:10,timezone:'Z'});
async function initializeDatabase(){
 const conn=await mysql.createConnection({host:process.env.DB_HOST||'localhost',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||''});
 const db=process.env.DB_NAME||'saferoute_db';
 await conn.query(`CREATE DATABASE IF NOT EXISTS \`${db.replace(/`/g,'')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
 await conn.end();
 const sql=fs.readFileSync(path.join(__dirname,'../database/schema.sql'),'utf8');
 const c=await mysql.createConnection({host:process.env.DB_HOST||'localhost',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',database:db,multipleStatements:true});
 await c.query(sql.replace(/CREATE DATABASE IF NOT EXISTS[^;]+;/i,'').replace(/USE\s+saferoute_db\s*;/i,''));
 await c.end();
}
module.exports={pool,initializeDatabase};
