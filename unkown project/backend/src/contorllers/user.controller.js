import {ApiResponse} from "../utils/ApiResponse.js";
import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js"
import { User } from "../models/user.model.js";



const registerUser = asyncHandler(async (req,res) => {
  const {name,email } = req.body
  console.log("email: ",email)
  console.log("name: ",name)
  
  if(
  [name,email].some((field) => field?.trim() === "")

  ){
    throw new ApiError(400,"all fields are required")
  }

  const existedUser = await User.findOne({
    $or: [{name},{email}]
  })

  if(existedUser){
    throw new ApiError(409,"User with emial or uswrename3 already exists ")
  }
  const user = await User.create({
    name,
    // avatar:avatar.url,
    // coverImage:coverImage?.url || "",
    email,
    // username:username.toLowerCase(),
  })


  const createdUswer = await User.findById(user._id).select(
    "-password -refreshToken"
  )

  if (!createdUswer) {
    throw new ApiError(500,"something went wrong while registering uswer")
  }
  return res.status(201).json(
    new ApiResponse(200,createdUswer,"Uswer regsiterd sussfully")
  )
})


export {registerUser}