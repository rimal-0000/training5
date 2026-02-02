import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    googleId:String,
    Image: String,
    googleAccessToeken : String
})

const User = mongoose.model("User", userSchema)

export default User