const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const authRouter = require('./routes/authRouter')
const userRouter = require('./routes/userRouter');
const bookRouter = require('./routes/bookRouter')
const app = express()
app.use(express.json());
app.use(cors())
connectDB()

app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);
app.use('/api/book',bookRouter);

module.exports = app;