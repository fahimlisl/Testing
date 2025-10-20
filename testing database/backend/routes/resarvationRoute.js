import express from 'express';
import {sendReservation}  from '../controller/reservation.js';
import {upload} from '../middlewares/multer.js'











const router = express.Router();
// router.post('/send',sendReservation)
router.route("/admission").post(
  upload.fields([
    {
      name:"profilePicture",
      maxCount:1
    },
  ]),
  sendReservation);
export default router;