import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 4001;

//midlleware
app.use(express.json())

//encoded middleware for body
app.use(express.urlencoded({extended:true}))

// dummy data base 
let data = [
    {
        id:1,
        title:'Summer Love',
        author:"Subin Bhattrai",
        description:"this is a love story book of character saya",
        createdAt: new Date().toString(),
    },
    {
        id:2,
        title:'The Alchemist',
        author:"Paulo Coelho",
        description:"this is a story book of Paulo Coelho",
        createdAt: new Date().toString(),
    }
]
console.log(data)

// create a route for books 

//get all data 
app.get('/books', (req, res) =>{
    try{
        if(data){
            res.status(200).json({
                message:"Data Fetched Successfully",
                data:data
            })
        }else{
            res.status(404).json({
            message:"Data not Found"
            })
        }
    }catch(err){
        res.status(500).json({
            message:err.message || "Something went wrong in backend"
        })
    }
})

//get single data
app.get('/books/:id', (req,res)=>{
    const{id}=req.params
    try{
        const singledata= data.find((item) => item.id === parseInt(id))
        if(singledata){
            res.status(200).json({
                success: true,
                message: `Data of ${id} has been retrieved successfully`,
                data: singledata
            })
        }
        else{
        res.status(400).json({
            success: false,
            message:"Id doesn't exists"
        })
        }
        }
        catch(err){
            res.status(500).json({
                success: false,
                message: err.message || "Something went wrong"
            })}
        })

app.post('/books',(req,res)=>{
    const {title, author, description} = req.body
    console.log(title, author, description)
    
    if(!title || !author || !description){
        res.status(400).json({
            success:true,
            message: "All fields are required"
        })
    }
    try{
        const newData={
            id:data.length+1,
            title,
            author,
            description,
            createdAt: new Date().toString()
        }

        //pushing into existing array
        data.push(newData)
        res.status(201).json({
            success:true,
            message:"Data created successfully",
            data:newData
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message||"Something went wrong"
        })
    }
})
//delete garne
app.delete("/books/:id",(req,res)=>{
    const id=   Number(req.params.id)
    const delvalue= data.findIndex((items)=> items.id === id)
    console.log(delvalue);

    if(delvalue == -1){
      res.status(400).json({
        success: false,
        message:"Book not found"
      })
    }
    try{
        data.slice(delvalue, 1)
        res.status(200).json({
            success:true,
            message:"Data deleted successfully"
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message ||"something went wrong"
        })
    }
})

//update ko
// app.update('/books/:id', (req,res)=>{

// })


// empty route 
app.use("/", (req, res, next) =>{
    res.send("Welcome to the API World")
})
// error 
app.use((req, res, next) =>{
    res.status(404).send({
        message:"Page not found"
    })
})

app.listen(PORT, () =>{
    console.log(`Server is Running on http://localhost:${PORT}`)
})