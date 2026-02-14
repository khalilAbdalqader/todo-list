import db from '../config/database.js';

// const pool = require('../db');

// async function findByEmail(email) {
//   const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
//   return result.rows[0];
// }


// export const find= ()=>{}




    export const addTask =async (client,data)=>{
        return  client.query(
            `INSERT INTO tasks (user_id,title,detail,deadline)
            VALUES ($1, $2,$3,$4)
            RETURNING id`,
            [data.user_id ,data.title,,data.detail,data.deadline]
        );
         
    }

    export const checkCategouryForNewTask =async (client,existingIds,user_id)=>{
        return client.query(
              `SELECT * FROM category
                WHERE id = ANY($1)
                AND user_id = $2`,
                [existingIds, user_id]
             );

    };
    export const addNewCategouryForNewTask =async (client,values,placeholders)=>{
       return client.query(`
            INSERT INTO category (user_id,title)
            VALUES ${placeholders}
            RETURNING *
          `, values);
    };


    export const addTaskIdWithCatgoriesId = async (client,ListOfcatgoriesIdAndUserId,placeholders) =>{

        return   client.query(
          `INSERT INTO tasks_categories (task_id, category_id)
          VALUES ${placeholders}`,
          ListOfcatgoriesIdAndUserId
        );


    
    }



  



