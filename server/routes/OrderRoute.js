import express from "express"
import {allOrders, placeOrder, usersOrder, verifyOrder,  updateOrderStatus} from "../controllers/OrderController.js"
import  authMiddle from "../middleware/Auth.js"


const orderRouter = express.Router()


orderRouter.post("/place" , authMiddle , placeOrder)
orderRouter.post("/verify" ,  verifyOrder)
orderRouter.post("/userorders" ,authMiddle,  usersOrder)
orderRouter.get("/list" , allOrders)
orderRouter.post("/status" , updateOrderStatus)


export default orderRouter