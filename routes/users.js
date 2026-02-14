import express from 'express';

const router=express.Router();




router.get('/',(req,res)=>{
    // يلى نشتغل على الداتا بيس
    res.send(`hello, you are in users router, what it is happen you do ?`);

})



export default  router;