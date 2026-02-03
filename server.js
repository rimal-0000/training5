import express from "express";
import dotenv from "dotenv";
import router from "./Routes/user.routes.js"
import home from "./home.routes.js";
import connectionDB from './db.js'
import cors from "cors";

dotenv.config();

const app = express();

//middleware for parsing  the req body to json
app.use(express.json())

//router files
// app.use("/user", router)//user.routes.js lai chalni diffn file ma
// app.use("/home", home)//home chalne

//middleware for parsing the req body to urlencoded
app.use(express.urlencoded({extended:true}));

//builtin middleware
//jsonrw lencoded wala ho

app.use("/public",express.static("public"))
app.use("/assets",express.static("assets"))

//third part middleware
//cors middleware - helps to access the api from different domain-domain main facebbok hyah tyan

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true,
    methods:['GET', 'POST', 'PUT', 'DELETE'],
    Headers:['Content-type', 'Athorization'],
}))

//set up the port to run the project
const PORT=process.env.PORT||4000; 
console.log(process.env.PORT)
const myseckey = process.env.MYSECRETKEY
console.log("MY secret key is:",myseckey)



//about page ko lagi
app.get("/about", (req,res)=>{
    res.send("This is about page")
});

//chaining middleware
app.use("/go",(req,res,next)=>{
    console.log(req.method, req.url)
    console.log("Global middleware")
    next()
})

//specific ko lagi
 app.use("/midd",
(req,res,next)=>{
    console.log("First middleware is called...")
    next()
 },
(req,res,next)=>{
    console.log("Second middlewrae is called....")
    next()
},
(req,res,next)=>{
    console.log("Third middlewrae is called....")
}
);

//get by id wala for mondodb
app.get('/user/:id', async(req,res)=>{
    const id = req.params.id
    const data= await User.findById(id)
    res.status(200).json({
        message:'user fetched successfully',
        data:data
    })
})
//Error handling middleware
//regular route

app.get('/error',(req,res,next)=>{
    console.log("Something went wrong")
})

//error handling middleware- usues 4 parameter (err, aru)
app.use((err,req,res,next)=>{
    console.log("Error handling middleware is called", err)
})
app.use((err,req,res,next)=>{
    res.status(err.status || 500).json({
        message:err.message || "Something went wrong"
    })
})

//404 error handling middleware
app.use((req,res,next)=>{
    res.status(404).json({
        message: "Page not Found"
    })
})
//create a route from emppty path 
app.get("/",(req,res)=>{
    res.send("Welcome to my first express server")
})

//create a url to read the res
app.listen(PORT, ()=>{
    console.log(`server is runnning on port http://localhost:${PORT}`)
})