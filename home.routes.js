import express from "express"
const home = express.Router();

home.get("/",(req,res)=>{
    const file= "./home.routes.js";
    console.log(file);

    if(file){
        res.status(200);
        res.download(file);
        res.send({
            message:"file has been downloaded successflly"
        });
    }
    else{
        res.status(400);
        res.send({
            message:"file not found"
        })
    }
});
//make a post req and validate the name and address whre its empty or not
home.post('/',(req,res)=>{
    const { name, address } = req.body;

    if(!name || !address || !name.trim()==='' || !address.trim()===''){
       res.status(400);
       res.send({
        message:"Name and address is empty"
       })
    }
    else{
        res.status(200)
        res.send({
            message:"Those are not empty",
            data: {name,address}
        })
    }
})

export default home;