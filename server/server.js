import express from "express"
import cors from "cors"
import { connectdB } from "./config/Db.js"
import FoodRoutes from "./routes/FoodRoutes.js"
import userRouter from "./routes/UserRoutes.js"

import "dotenv/config"
import cartRouter from "./routes/CartRoutes.js"
import orderRouter from "./routes/OrderRoute.js"

//app config
const app = express()

const port = process.env.PORT || 4000

//middleware
app.use(cors())
app.use(express.json())

//db connection
connectdB()

//api endpoint

app.use("/api/food" , FoodRoutes)
app.use("/images" ,express.static('uploads'))

app.use("/api/user" ,userRouter )
app.use("/api/cart" ,cartRouter)

app.use("/api/order" ,orderRouter)

app.listen(port , ()=>{
    console.log(`server ${port}`)
})