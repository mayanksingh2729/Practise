const express=require('express')
const mongoose=require('mongoose')

const app=express()

app.use(express.json())

const db=()=>{
    mongoose.connect("mongodb://localhost:27017/crud")
    console.log("Mongodb Connected Successfully")
}

db()

const routes=require('./routes/routes')

app.use('/api',routes)

const server=app.listen(5000, ()=> console.log("Server is Running on Port 5000"))