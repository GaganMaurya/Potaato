import userModel from "../models/UserModel.js"


export const addToCart = async(req , res)=>{
   try{  
         const id = req.body.userId    //this is coming from auth.js
         const itemId = req.body.itemId

         let userData = await userModel.findOne({_id : id})
         let cartData = await userData.cartData
        
          if(!cartData[itemId]){
                  cartData[itemId] = 1
          }else {
            cartData[itemId] +=1
          }

          await userModel.findByIdAndUpdate(id, {cartData})
          res.json({success:true , message : "Added to cart"})

   }catch(e){
          console.log(e)
          res.json({success:false , message : "errror kaise aya?"})
   }
}

export const removeItemFromCart =async(req , res)=> {
    try {
         const id = req.body.userId    //this is coming from auth.js
         const itemId = req.body.itemId

         let userData = await userModel.findOne({_id : id})
         let cartData = await userData.cartData
        
          if(cartData[itemId] > 0){
                  cartData[itemId] -= 1
          }

          await userModel.findByIdAndUpdate(id, {cartData})
          res.json({success:true , message : "removed from cart"})
    } catch (error) {
         console.log(error)
          res.json({success:false , message : "errror kaise aya remove krne me?"})
    }

}

export const getCart = async(req , res)=> {
    try {
         const id = req.body.userId    //this is coming from auth.js
         let userData = await userModel.findOne({_id : id})
         let cartData = await userData.cartData
          
          res.json({success:true , cartData : cartData})

          
    } catch (e) {
         console.log(e)
          res.json({success:false , message : "errror kaise aya cart banane me?"})
    }

}