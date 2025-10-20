import mongoose from "mongoose";

export const dbConnection = () => {
  mongoose.connect(process.env.MONGODB_URI,{
    dbName:"resturrantt"
  }).then(() =>{
    console.log("connected to db")
  }).catch(err=>{
    console.log("some error occuored",err)
  })
}
