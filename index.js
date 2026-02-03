import express from "express";
import dotenv from "dotenv";
import connectionDB from './db.js'
import mongoose from "mongoose"


dotenv.config();
const PORT = process.env.PORT || 4000
const app = express();

//middleware for parsing  the req body to json
app.use(express.json())

//middleware for parsing the req body to urlencoded
app.use(express.urlencoded({extended:true}));

// connecting mongodb
connectionDB();

// mongo schema 
const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:String,
    password: String
})
console.log(UserSchema)


//model-model means the proto type of the schema
const User = mongoose.model("User", UserSchema);
console.log(User)

//post url
app.post('/user',async (req, res) => {
    const data = req.body;


//saving the data to the database
const newUser = new User(data);
await newUser.save();

res.status(201).json ({
    message:"User Created Suceesfully",
    data: newUser,
});

app.get("/user", async (req, res) => {
    const data = await User.find();
    res.status(200).json({
        message: "User Found Successfully",
        data: data,
    });
});


});

//delete ko
app.delete("/user/:id", async(req,res)=>{
    const id = req.params.id;
   
    //yo nagarey ni hunxw
    if (!mongoose.Types.ObjectId.isValid(id)) {     
  return res.status(400).json({ message: "Invalid ID" });
}
    const deletedata= await User.findByIdAndDelete(id)                               
    
    res.status(200).json({
        message:"Deleteion successfull",
        data: deletedata
    })

});

//update ko
app.put("/user/:id", async(req,res)=>{
    const id = req.params.id;
     const newData = req.body
    const options = {new:true}

    if (!mongoose.Types.ObjectId.isValid(id)) {   
  return res.status(400).json({ message: "Invalid ID" });
}
    const updatedata= await User.findByIdAndUpdate(id, newData, options)                               
    
    if(!updatedata){
        return res.status(404).json({
        message:"Data not found"
    }) 
  }
    else {
        return res.status(200).json({
        message:"update successfull",
        data: updatedata
    })
    }
    
});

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