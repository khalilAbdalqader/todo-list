import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import routers from './routes/index.js';
const app =express();



// app.use(cors({
//   origin: "http://localhost:4200"
// }));
app.use(cors());
app.use(express.json());


app.use('/api/', routers);






// import {serverConction} from './server.js';
// import getMain from './routers/index.js';
//هذا في نوع ملزم أحط الإمتداد       "type": "module",






// getMain;

// const { Client } = require('pg');

// import pool from './database/index.js';




// const client = new Client({
//   host: 'localhost',
//   user: 'postgres',
//   password: 'Pospass#@1',
//   database: 'postgres',
//   port: 5437,
// });




// app.get("/users", async (req, res) => {
//   const result = await pool.query("SELECT * FROM users");
//   res.json(result.rows);
// });






// async function main() {
//   try {
//     await client.connect();
//     console.log('✅ Connected to PostgreSQL');

//     // const res = await client.query('SELECT NOW()');
//     const res = await client.query(`
//         CREATE TABLE users (
//   id SERIAL PRIMARY KEY,
//   name TEXT,
//   email TEXT
// );`);
//     console.log(res.rows);

//   } catch (err) {
//     console.error('❌ Error', err);
//   } finally {
//     await client.end();
//   }
// }

// main();


export default app;