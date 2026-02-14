import pg from "pg";


const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER,     
  host: process.env.DB_HOST,       
  database: process.env.DB_NAME,   
  port: process.env.DB_PORT,   
  password: process.env.DB_PASS,   

});


// async function testDB() {
//   try {
//     const client = await pool.connect();
//     console.log("✅ اتصال قاعدة البيانات ناجح");
//     client.release(); // إعادة الاتصال للـ Pool
//   } catch (err) {
//     console.error("❌ خطأ في الاتصال بقاعدة البيانات:", err);
//   }
// }

// testDB();



// console.log(pool);


export default pool; 
