export const validateUser = (req,res, next) =>{

    const {  name, email, password, dateOfBirth, address, gender, role} = req.body;

    if(name.length < 3 && name.trim() == ""){
        res.status(400).json({
            success:false,
            message:"Name must be at least 3 characters long",
        })
    }

    if(name.charAt(0).toUpperCase() != name.charAt(0)){
        res.status(400).json({
            success:false,
            message:"Name must start with an uppercase letter",
        })
    }

   if(!isNaN(name)){
    res.status(400).json({
        success:false,
        message:"Name cannot be a number",
    })
   }

   // email validation

   let regExp = '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/'
   if( !email.match(regExp)){
    res.status(400).json({
        success:false,
        message:"Email is not valid",
    })
   }
   


    next();
}