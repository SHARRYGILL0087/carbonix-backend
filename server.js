import express from "express"
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))

app.get('/',(req,res)=>{
    res.send("App is Running")
})


import userRouter from './routes/userRoutes.js'
import sellerRouter from './routes/sellerRoutes.js'

app.use('/user',userRouter)
app.use('/seller',sellerRouter)

app.listen(port,()=>{
    console.log(`Server is Listing at ${port}`)
})