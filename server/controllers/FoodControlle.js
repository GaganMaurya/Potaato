import foodModel from "../models/FoodModel.js";
import fs from "fs"

//add fooditem

export const addFood = async(req , res)=>{
 try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image file uploaded" });
    }

    const image_filename = req.file.filename;

    const { name,des, price, category } = req.body;

    const food = await foodModel.create({
      name,
      des,
      price,
      category,
      image: image_filename
    });

    res.json({ success: true, message: "Data saved", food });
  } catch (error) {
    console.error("Add Food Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
   
}

export const listFood = async(req , res) =>{
 
  try {
     const foodlist = await foodModel.find()
     res.json({success: true , food : foodlist})

  } catch (error) {
    console.log(error)
    res.json({success: false , message : error.message})
  }
}

export const removeFoodItem = async(req, res)=>{
  try {

    const fooditem = await foodModel.findById(req.body.id)
    fs.unlink(`uploads/${fooditem.image}` , ()=>{})
    await foodModel.findByIdAndDelete(req.body.id)
    res.json({success :  true , message : "food removed"})
    
  } catch (error) {
     console.log(error)
    res.json({success: false , message : error.message})
  }
}