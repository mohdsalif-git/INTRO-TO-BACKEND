import User from "../models/user.model.js";
import bcrypt from 'bcrypt'

const registerUser = async (req , res) =>{
    try{                                                      
        const {username, email, password} = req.body; 
        
        // basic validation

        if( !username || !email || !password){
            return res.status(400).json({message: "All field are importants!"})
        }

        //check if user exist already

        const existing = await User.findOne({email: email.toLowerCase()});
        if(existing){
            return res.status(400).json({message: "user already existed!"});
        }

        // create a user

        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false,
        });

        res.status(201).json({
            message: "User registered",
            user: {user: user._id, email: user.email, username : user.username}
        });


    }
    catch(err){

        res.status(500).json({message : "Interna server error", error: err.message})

    }
}

// const getAllUser = async (req,res) =>{
//     try{
//         const users = await User.find({});
//         res.status(201).json(users);

//     }
//     catch(err){
//         res.status(500).json({message:err});
//     }
// }

const loginUser = async (req,res) =>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if(!user){
            return res.status(400).json({message:"user not find"});
        }

        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({message: "invalid credential"});

        res.status(200).json({
            message: "user logged in",
            user:{
                id: user._id,
                email:user.email,
                username: user.username
            }
        });

    }
    catch(err){

        res.status(500).json({message: "Internal server error"})

    }
}

const logoutuser = async (req,res) =>{
    try{

        const {email} = req.body;
        const user = await User.findOne({
            email
        });

        if(!user) return res.status(400).json({message: "user not found"});

        res.status(200).json({message: "logout successfully"})

    }
    catch(err){

        res.status(500).json({message:" Internal server error"});

    }
}
export{
    registerUser,
    loginUser,
    logoutuser
}
