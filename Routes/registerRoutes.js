const express = require("express");
const bcrypt = require("bcrypt");
const Register = require("/mongo/Model/Register");
const router = express.Router();
router.post("/register", async(req, res) => {
    try {
        const {name, email, contact, password} = req.body ;

        const existingUser = await Register.findOne ({ email });

        if(existingUser){
            return res.status(400).json({ message : "user already exist"})
        }

        const salt = await bcrypt.genSalt(10);

     const hashPassword = await bcrypt.hash(password,salt);
     const newUser = new Register ({
        name, email, password: hashPassword, contact,
     });

     await newUser.save();

     res.status(201).json({
        message: "User Registered Successfully", 
        data: newUser,
     });
    } catch (error){
        res.status(500).json({
            message: "server error", 
            error : error.message,
        });
    }

});
router.put("/register/id", async (req,res)=>{
    try {
        const  UpdatedUser = await Register.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.json (UpdatedUser);
    }
    catch(error)
{
    res.status(500).json ({error:error.messege});
}
});
module.exports = router;