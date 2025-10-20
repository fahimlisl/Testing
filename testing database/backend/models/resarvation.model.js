import mongoose from "mongoose";

import validator from "validator"


const studnetSchema = new mongoose.Schema({
  fullName:{
    type:String,
    required:true,
    // minLength:[3,"first name must containg at least 3 character"]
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
  date:{
    type:String,
    required:true,
  },
  profilePicture:{
    type:String,
    required:true,
  }
})



export const Admission = mongoose.model("Admission",studnetSchema)