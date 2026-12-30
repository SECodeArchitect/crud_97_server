const express = require('express');
const app = express()
// const dotenv = require('dotenv')
// dotenv.config() aik or shortcut dot env ko import karna ka 
require('dotenv').config()
const port = process.env.PORT
const connectDB = require('./db/connect')
const userRouter = require('./routes/user')
const cors = require("cors")

connectDB()
app.use(express.json())
// app.use(cors({origin:"https://crud-97-client-eta.vercel.app/"})) //idher ap ka frontend wala vercel pr jo ap na deploy kia ho ga wo wala url ai ga http://localhost:5173 ko remove kar dain ga 
 app.use(cors({origin:"process.env.FRONTEND_URL"}))
app.use('/api/v1',userRouter)



app.listen(port, () => {
  console.log(`server is up and running on  ${port}`)
})