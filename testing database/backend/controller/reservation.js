import ErrorHandler from "../error/error.js";


import { Admission } from "../models/resarvation.model.js";

import { uploadOnCloudinary } from "../utils/cloudinary.js";

export const sendReservation = async(req, res,next) => {
  const { fullName, lastName, email, date, phone} = req.body;
  if (!fullName || !email || !date || !phone || !profilePicture) {
    return next(new ErrorHandler("Please Fill Full Reservation Form!", 400));
  }



  const profilePictureLocalPath = req.files?.profilePicture[0]?.path;

  const profilePicture = await uploadOnCloudinary(profilePictureLocalPath)
  try {
    await Admission.create({ fullName, lastName, email, date,phone,profilePicture:profilePicture.url});
    res.status(201).json({
      success: true,
      message: "Reservation Sent Successfully!",
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(validationErrors.join(', '), 400));
    }

    // Handle other errors
    return next(error);
  }
};
