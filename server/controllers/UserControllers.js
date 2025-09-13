import userModel from "../models/UserModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

//login user
export const loginUser = async (req , res)=>{
   const {email, password} = req.body

   if (!email || !password) {
    return res.json({success : false , message : "please enter the data"})
   }

   try {
     const checkuser = await userModel.findOne({email})
     if(!checkuser){
          return res.json({success : false , message : "User Does NOt exist"})
     }

     const pass = await bcrypt.compare(password , checkuser.password)
     if(!pass) {
         return res.json({success : false , message : "Wrong Password"})
     }
     
     const token = await jwt.sign({id : checkuser._id} , process.env.JWT_SECRET)
     res.json({success : true , message : "Login successfully" ,user : checkuser ,  token : token })

   } catch (error) {
    return res.json({success:false , message : error.message})
   }
}

//register user
export const registerUser = async (req , res)=>{

    const {name , email, password} = req.body
    try {
        const checkuser = await userModel.findOne({email})
        if(checkuser){
            return res.json({success:false , message : "user already exist"})
        }
        
        //validating emailformat and strong format
        if(!validator.isEmail(email)){
            return res.json({success:false , message : "Please enter valid email"})
        }

        if(password.length < 8){
             return res.json({success:false , message : "Please enter atleast 8 character in password"})
        }
        
        const haspass = await bcrypt.hash(password , 10)

        const newUser = await userModel.create ({
            name ,
            email,
            password : haspass
        })

        const token = await jwt.sign({id: newUser._id } , process.env.JWT_SECRET)

        res.json({success : true , message : "user registered successfully" , 
            user : newUser , token})

    } catch (error) {
           return res.json({success:false , message : error.message})
    }



}