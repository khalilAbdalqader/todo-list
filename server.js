import app from './app.js';

app.listen(process.env.SERVER_PORT,()=>{
    console.log(`Welcome you listining for Port ${process.env.SERVER_PORT}`)
});

