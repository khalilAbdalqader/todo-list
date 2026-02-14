import express from 'express';
// import {getALLTasks,getALLTasksForUser,getSingleTask} from '../controllers/tasks-controller.js';

import * as tasksController from '../controllers/tasks-controller.js';

import {validate} from '../middlewares/errorHandler.js';
import {tasksSchema}  from '../validators/tasksValidator.js';


const router=express.Router();


// router.get('/',(req,res)=>{
//     res.send('GOOD JOP');
//     console.log('this is test path')
// });

router.get('/',tasksController.getALLTasks);
router.get('/:id',tasksController.getALLTasksForUser);
router.get('/task/:idTask',tasksController.getSingleTask);



// router.get('/:id',validate(tasksSchema),)


router.post('/',tasksController.addTaskWithCategories)

router.delete('/:id',tasksController.deleteTasks)



export default router;  