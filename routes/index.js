
import express from 'express';
import routerTASK from './tasks.js'
import routerUsers from './users.js'

const router = express.Router();

// router.get('/', (req, res) => {
// //   res.send('hello world');   
//   res.sendStatus(200)
// });

router.get('/',(req,res)=>{
    res.send(`<h1>WELCOME YOU ON SERVER</h1>`);
})



router.use('/tasks',routerTASK);

router.use('/users',routerUsers)

// router.get('/:id', (req, res) => {
//   res.send(`User ${req.params.id}`);
// });


// const get=app.get('/',(req,res)=>{
//     console.log('you have a new gust')
//     // res.sendStatus(200)
// });

// export default get;

export default router;

