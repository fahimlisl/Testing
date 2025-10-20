import express from 'express';
import dotenv from 'dotenv'
dotenv.config();
const app = express()


import userRouter from './routes/route.js'


//routes declartion
app.use("/api/v1/users",userRouter)



export { app }