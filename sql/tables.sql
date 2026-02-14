CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    first_name  CHARACTER(70) NOT NULL,
    last_name CHARACTER(70) NOT NULL,
    gender  CHARACTER(7) NOT NULL,
    email  CHARACTER(50)  NOT NULL,
    CONSTRAINT unique_email UNIQUE (email),
    date_of_birth DATE NOT NULL
);

CREATE TABLE category (
    id BIGSERIAL PRIMARY KEY,
    title CHARACTER(200) NOT NULL,
    added_by BIGINT REFERENCES users(id) DEFAULT 1
);

CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    title CHARACTER(200) ,  
    detail TEXT,
    id_user BIGINT REFERENCES users(id) NOT NULL,   
    --    //forgin key
     deadline TIMESTAMP 
);



CREATE TABLE tasks_catgories (
    task_id BIGSERIAL REFERENCES  tasks(id),   
    categoury_id BIGSERIAL REFERENCES category(id),
    date_addend TIMESTAMP  DEFAULT NOW(),
    CONSTRAINT tasks_categoury_pkey PRIMARY KEY (task_id,categoury_id)
);








-- get catgID and i send you all task that in catg and when it is added to this gatg 



-- primary key
-- NOT NULL
-- forgin key 
-- unique 
-- DEFULT VALUE


-- this is queries 

-- USERS
--1 اليوزر  اعطيني كل
-- قيد أن هذا حصراً للادمن 
 SELECT * FROM users;


-- يوزر واحد بحسب الايدي 
 SELECT * FROM users WHERE id=7;


--  يوزر واحد مع جوين آخذ كل التاسكات له 
-- هكذا تحصل على كل معلوماته وكل التاسك الذي لديه
 SELECT * FROM users LEFT JOIN tasks ON users.id=tasks.user_id WHERE users.id=1



-- هنا تحصل على كل معلوماته وكل التاسك الخاصة به 
 SELECT * FROM tasks
  JOIN users ON tasks.user_id =users.id
  WHERE tasks.user_id =1;


-- هنا كل التاسكات +كل تاسك اليوزر نيم تبعه مع كافة معلوماته المجلوبة من تيبل اليوزرس
SELECT * FROM tasks
  JOIN users ON tasks.user_id =users.id




  --نفس الشيء لكن لمقال معين 
  WHERE tasks.id =1;





-- هنا كل التاسكات ليوزر معين
 SELECT user_id,id FROM tasks WHERE  user_id=1;

 

-- كل التصنيفات
SELECT * FROM category;

-- كل التاسكات 
SELECT * FROM tasks;


-- عدد التاسكات لكل حساب - لحساب معين 


--  كل التاسك مع معلومات اليوزر 




-- كل التاسكات لكاتجيوري معينة 
    SELECT * FROM tasks_catgories WHERE categoury_id=2;


-- تاسك كل الكاتجيوري له 
SELECT * FROM tasks_catgories WHERE task_id=6;
-- + التاسك  بياناته
SELECT * FROM tasks JOIN tasks_catgories ON tasks.id = tasks_catgories.task_id WHERE tasks.id=6;



 SELECT tasks.id,COUNT(tasks_catgories.categoury_id) AS categories_count FROM tasks JOIN tasks_catgories ON tasks.id = tasks_catgories.task_id WHERE tasks.id=6;




-- done  التاسك مع اسماء الكاتجيوري تبعته 
-- SELECT
--     t.id,
--     t.title AS task_title,
--     ARRAY_AGG(c.title ORDER BY c.title) AS category_titles
-- FROM tasks_catgories tc
-- LEFT JOIN tasks t ON t.id = tc.task_id
-- LEFT JOIN category c ON tc.categoury_id= c.id 
-- GROUP BY t.id, t.title;

--  SELECT ARRAY_AGG() FROM  tasks_catgories LEFT JOIN tasks ON tasks_catgories.task_id= tasks.id  WHERE tasks_catgories.task_id=6;

--  SELECT id,title 
 






-- get number of task and category  == limit 


-- القاعدة العامة لها
 SELECT id,user_id,title FROM tasks WHERE user_id=10 LIMIT 2;
  SELECT id,first_name FROM accounts OFFSET 9 LIMIT 10 ;


-- OFFSET=(page-1) * (10 العدد المطلوب)
-- PAGE = 1
    SELECT id,user_id,title FROM tasks ORDER BY id OFFSET 3 LIMIT 3 ; 

-- PAGE = 2
SELECT id,user_id,title FROM tasks ORDER BY id OFFSET 3 LIMIT 3;

-- PAGE = 3
SELECT id,user_id,title FROM tasks ORDER BY id OFFSET 6 LIMIT 3 ; 


-- مهم يعطي الرقم الكلي لكل الصفوف ويضعه كقيمة لكل عنصر 
-- تبع الباك يأخذه من أي سطر ويرسله بمسمى  total_count 
 SELECT id,user_id,title,COUNT(*) OVER() AS total_count FROM tasks ORDER BY id OFFSET 3 LIMIT 3  ;

-- http://127.0.0.1:8080/api/tasks?page=1&limit=3


-- admin 


-- user



-- filter

-- order with date 
-- giveing limit rows
-- serching for task and category






-- SELECT tasks.id, tasks.title, tasks_catgories.task_id,ARRAY_AGG(categoury_id) 
-- FROM tasks_catgories LEFT JOIN tasks ON tasks.id = tasks_catgories.task_id 
-- LEFT JOIN categoury ON tasks_catgories.category_id= categoury.id
--  GROUP BY (task_id ,tasks.title, tasks_catgories.task_id,tasks.id)




-- join 


-- cheak that a value is true for ex gender is only male or female 
-- handle errors





-- extension of time
-- deadline tracking
