import db from '../config/database.js';

import * as taskService from '../services/tasks.service.js';


// api/tasks?page=2&limit=3
//FOR ADMAIN
export const getALLTasks = async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit, 10) || 5, 100);
  const offset=(page -1) * limit;

  const query=`SELECT *,
       COUNT(*) OVER() AS total_count 
       FROM tasks ORDER BY id
       OFFSET $1 LIMIT $2  ;`

  const { rows } = await db.query(query, [offset ,limit]);

  const result = {
    total_count:rows.length ? rows[0].total_count :0 ,
    page,
    limit,
    rows
  }

  res.json(result)

};

// api/tasks/:idUser
// جلب كل التاسكات ليوزر
export const getALLTasksForUser= async (req,res)=>{
  const idUser=req.params.id;
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit, 10) || 5, 100);
  const offset=(page -1) * limit;

 const query= `
 SELECT
  t.id        AS task_id,
  t.user_id,
  t.title     AS task_title,
  t.detail    AS task_detail,
  t.deadline  AS task_deadline,

  COALESCE(
    JSON_AGG(
      JSON_BUILD_OBJECT(
        'category_id', tc.categoury_id,
        'title',       c.title,
        'added_by',    c.added_by,
        'date_added',  tc.date_addend
      )
    ) FILTER (WHERE tc.categoury_id IS NOT NULL),
    '[]'
  ) AS categories
FROM tasks t
LEFT JOIN tasks_catgories tc ON tc.task_id = t.id
LEFT JOIN category c         ON c.id = tc.categoury_id
WHERE t.user_id = $1
    GROUP BY
    t.id,
    t.user_id,
    t.title,
    t.detail,
    t.deadline
     OFFSET $2 LIMIT $3  ;
    `
  const {rows} =await db.query(query,[idUser,offset ,limit]);
  res.json(rows);
}

// api/tasks/task/:idTask
// جلب تاسك واحد
export const getSingleTask= async(req,res)=> {
  const query= `
  SELECT
  t.id        AS task_id,
  t.user_id,
  t.title     AS task_title,
  t.detail    AS task_detail,
  t.deadline  AS task_deadline,

  COALESCE(
    JSON_AGG(
      JSON_BUILD_OBJECT(
        'category_id', tc.categoury_id,
        'title',       c.title,
        'user_id', c.user_id,
        'date_added',  tc.date_addend
      )
    ) FILTER (WHERE tc.categoury_id IS NOT NULL),
    '[]'
  ) AS categories
FROM tasks t
LEFT JOIN tasks_catgories tc ON tc.task_id = t.id
LEFT JOIN category c         ON c.id = tc.categoury_id
WHERE t.id= $1
    GROUP BY
    t.id,
    t.user_id,
    t.title,
    t.detail,
    t.deadline
  `
  const {rows} =await db.query(query,[req.params.idTask])
  res.json(rows)

}


export const getTaskByCategory = async (req,res)=>{
  const query= `
  SELECT * FROM tasks_catgories tc JOIN tasks t ON t.id=tc.task_id  WHERE t.user_id=1 AND tc.categoury_id=2;
  `
}


//  INSERT INTO  tasks_catgories SELECT t.id, c.id FROM tasks t JOIN category c ON c.id = 4 WHERE t.id = 14  AND t.user_id = 8  AND c.user_id = 8;

// INSERT INTO tasks_categories (task_id, category_id)
// SELECT t.id, c.id
// FROM tasks t
// JOIN categories c ON c.id = $2
// WHERE t.id = $1
// AND t.user_id = $3
// AND c.user_id = $3;

// const result = await pool.query(query, values);

// if (result.rowCount === 0) {
//   throw new Error('Invalid task or category for this user');
// }

// WHERE t.id = $1        -- اختر التاسك المطلوب
// AND t.user_id = $3    -- تأكد أنه يخص المستخدم
// AND c.user_id = $3    -- تأكد أن التصنيف يخص المستخدم

// const values = [taskId, categoryId, userId];

// نحل هنا الإشكال اليوزر ايدي موضوع لكاتجيوري شكل وللتاسك شكل آخر مع انهم مرتبطات ببعض والكاتجيوري خاص

// DELETE FROM person WHERE  id=5
//  UPDATE category SET user_id=11 WHERE id=11;



// api/tasks/task/17
    
export const addTaskWithCategories= async (req,res)=>{

  const data= {
    user_id:req.body.user_id,
    title:req.body.title,
    detail:req.body.detail,
    deadline:req.body.deadline,
    catgories:req.body.catgories
  }

   const resultAsMassege = await taskService.addTask(data);

   res.send(resultAsMassege)
   
    // const userId = req.user.id; // من auth middleware

//   const query=`

//   INSERT INTO tasks_categories (task_id, category_id)
// SELECT t.id, c.id
// FROM tasks t
// JOIN categories c ON c.id = $2
// WHERE t.id = $1
//   AND t.user_id = $3
//   AND c.user_id = $3;
  
//   `
  
  
  
  // const {rows}= await db.query(query,[user_id,title,detail,deadline])


  // AND c.id IN ($2, $3, $4)




// INFORMATION = QUERY








}



export const deleteTasks= async(req,res) => {
   
  // const idTask=  req.params.id;

  // taskService.deleteTaksk(idTask)


    // res.send(200);
    // هذه تخصصها هنا 

      // 1.نتحقق من الفاليديشن تبع القيمة
      // 2.نطلب من السيرفس الفنشن الي بدي اياه

      // const deRes  
    
    //  const post = await taskService.deleteTaksk(
      //   req.user.userId,
      //  idTask
      // );
      
      // return responseSender.sendSuccessResponse(res, post);



  console.log(result.rowCount);
  console.log(result.rows);
  res.send(200);

  if (result.rows.length > 0) {
  console.log("تم حذف:", result.rows[0]);
}



try {
    const idTask=  req.params.id;
    const query= `DELETE FROM tasks WHERE id=$1 RETURNING *`  
    const result =await db.query(query,[idTask]);


    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "the tasks is not exists!"
      });
    }

    res.status(200).json({
      message: "تم الحذف بنجاح"
    });




}
catch (error) {

}

  // console.log(req.params.id);
}




