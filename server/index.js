
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import morgan from 'morgan'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import connectDb from './config/connectDB.js'
import userRouter from './route/user.route.js'
import categoryRouter from './route/category.route.js'
import uploadRouter from './route/upload.router.js'
import subCategoryRouter from './route/subCategory.route.js'
import ProductRouter from './route/product.route.js'



const app= express()
app.use(cors({
    credentials:true,
    origin: process.env.FRONTEND_URL
}))
app.use(morgan('dev')); // good for development


app.use(cookieParser())
app.use(helmet({
    crossOriginResourcePolicy:false
}))

const port = 8080 || process.env.port

app.get("/",(req,res)=>{
    //server to client
    res.json({
        message:"server is running" + port

    })
})

app.use(express.json())
app.use('/api/user',userRouter)
app.use('/api/category',categoryRouter)
app.use("/api/file",uploadRouter)
app.use("/api/subCategory",subCategoryRouter)
app.use("/api/product",ProductRouter)

connectDb().then(()=>{
    app.listen(port,()=>{
    console.log("Server is running",port)
    
})
})

