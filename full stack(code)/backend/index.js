import express from 'express';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import { DB_NAME } from './constants.js';

import bookRoute from "./route/root.route.js"

import cors from "cors"


const app = express()

dotenv.config();

const port = process.env.PORT || 4000;

app.use(cors())
try {
  const connectionInstance = mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
  console.log(`\nmongodb connected !! DB host `);
  // console.log(connectionInstance)
} catch (error) {
  console.log("mongodb connection error",error)
  process.exit(1)
}

// definign routes 

app.use("/book",bookRoute)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})