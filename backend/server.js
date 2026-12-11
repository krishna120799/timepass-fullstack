const express=require("express")
const cors=require("cors")
const publicRoute = require("./routes/public.routes")
const userRoute = require("./routes/userRoute.routes")
const authentication = require("./middlewares/authentication")

const app=express()
app.use(express.json())

app.use(cors(
    {origin:"https://timepass-fullstack-8qxu.vercel.app/"}
))

app.get("/health",(req,res)=>{
    res.status(200).json({message:"health is good"})
})

app.use("/v1",publicRoute)

app.use("/posts",authentication,userRoute)


app.listen(8090,()=>{
    console.log("server is running")
})

