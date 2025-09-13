import express from "express"
import {addToCart , removeItemFromCart , getCart} from "../controllers/CartControllers.js"
import authMiddle from "../middleware/Auth.js"

const cartRouter = express.Router()

cartRouter.post("/add" ,authMiddle ,  addToCart)
cartRouter.post("/remove" ,authMiddle ,  removeItemFromCart)
cartRouter.post("/get" ,authMiddle, getCart)

export default cartRouter