import db from '../config/database.js';
import AppError from '../errors/AppError.js';

import * as taskModel from '../models/tasks-model.js'

// throw new AppError('المستخدم غير موجود', 404);


export const  deleteTaksk = async (id) => {

// هنا يرجع رسالة : يعالح الداتا الجاية من الموديل ويخبرك هل الوضع صح أو لا للكونترولر

  //   async function getUserProfile(email) {
  // const user = await userModel.findByEmail(email);
  // if (!user) throw new Error('User not found');
   
  const result = await pool.query(
    'DELETE FROM users WHERE id = $1 RETURNING *',
    [id]
  );

  // throw exceptionGenerator("Post to update not found", 404);

  if (result.rowCount === 0) {
    throw new AppError('المستخدم غير موجود', 404);
  }

  return result.rows[0];

    // postsData[postIndex] = {...postsData[postIndex], ...updatedPost};
    // return postsData[postIndex];


}


export const addTask= async(data)=>{ 

  const client = await  db.connect();
  
  try {
    // starting
    await client.query('BEGIN');


    //enter the task

    const taskResult = await taskModel.addTask(client,data);

    const taskId = taskResult.rows[0].id;

    //check and enter the categories
    const ListOfcatgoriesId= await handleCategories(data.user_id,data.catgories);

    //add the categories to its tasks
      if(ListOfcatgoriesId.length>0) {
        const ListOfcatgoriesIdAndUserId=[taskId];
        const placeholders=ListOfcatgoriesId.map((el,index) => {
          ListOfcatgoriesIdAndUserId.push(el.id);
          return `($1,$${index+2})`;
         }).join(',');
            const addTaskIdWithCatgoriesId =await taskModel.addTaskIdWithCatgoriesId(client,ListOfcatgoriesIdAndUserId,placeholders);
      }

      
          await client.query('COMMIT');
          return ;
  }

  catch(error) {
      await client.query('ROLLBACK'); 
       throw error;
  }
  finally {
  client.release();
}


}


  const handleCategories = async (userId,categories) =>{
        const existingIds = [];    
        const TitleToInsert = [];  
        let listOfCateguries=[];
        
        for (const el of categories) {
        if (!el.id) {
          TitleToInsert.push(el.title);
        } else {
          existingIds.push(el.id);
            }
        }

         if (existingIds.length > 0) {

        const result = await checkCategouryForNewTask(client,existingIds,user_id);
        listOfCateguries=result.rows;


          //هنا أرمي ايرور لإن بعض الكاتجيوري غير خاص فيه .. إذن عطل العملية وأرمي خطأ
          // if(listOfCateguries.length!=existingIds.length)
          //   return 0 ; 
        //     if (categoryResult.rowCount === 0) {
        //   throw new Error('Category لا تخص هذا المستخدم');
        // }

         }

      if(TitleToInsert.length>0) {
        
      let values=[user_id];
      const placeholders=TitleToInsert.map((el,index)=>{
        values.push(el)   
        return `($1,$${index+2})`
      }).join(',');
     
      const insertResult = await addNewCategouryForNewTask(client,values,placeholders);
          listOfCateguries=[...listOfCateguries,...insertResult.rows].map(el=>el.id)
    }
    return listOfCateguries;

    }





