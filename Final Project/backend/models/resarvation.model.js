import mongoose from "mongoose";

import validator from "validator"


const resarvationSchema = new mongoose.Schema({
  firstName:{
    type:String,
    required:true,
    minLength:[3,"first name must containg at least 3 character"]
  },
  lastName:{
    type:String,
    required:true,
    minLength:[3,"last name must containg at least 3 character"]
  },
  email:{
    type:String,
    required:true,
    validate:[validator.isEmail,"provide a valid email"]
  },
  phone:{
    type:String,
    required:true,
    minLength:[10,"must conatin 10 digits"],
    maxLength:[10,"must conatin 10 digits"]
  },
  // dateOfBirth:{
  //   type:String,

  // }
  time:{
    type:String,
    required:true,
  },
  date:{
    type:String,
    required:true,
  }
})



export const Reservation = mongoose.model("Resarvation",resarvationSchema)