import {addFood , listFood , removeFoodItem} from '../controllers/FoodControlle.js'
import express from "express"
import multer from "multer"

const foodRouter = express.Router()

//image storage 
const storage = multer.diskStorage({
    destination : "uploads" ,
    filename: (req, file, cb) => {
    if (!file) return cb(new Error("No file uploaded"));
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
   
  },
  
})

const upload = multer({storage : storage})

foodRouter.post("/add" , upload.single("image") , addFood)
foodRouter.get("/list" , listFood)

foodRouter.post("/remove" , removeFoodItem)


export default foodRouter