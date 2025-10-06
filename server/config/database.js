require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async()=>{
    try{
        const MONGO_URI  = process.env.Mongo_URI;
        await mongoose.connect(MONGO_URI,{
            ssl:true
        })
        console.log('Database connected sucessfull')
    }catch(err){
        console.log('Database failed',err.message)
    }
}
mongoose.connection.on('error',(err)=>{
    console.error('Database connection failed',err.message)
})

module.exports = connectDB;