import {Post} from '../models/post.model.js';


//create post
const createPost = async (req, res)=>{

    try{
        const {name, description, age} = req.body;

        // console.log(name,description,age);
        if(!name|| !description || !age){
            return res.status(400).json({message:"All field are required"});
        }
        const post = await Post.create({name,description,age});

        res.status(201).json({message:"post created succesfully" ,post:{name:post.name,description:post.description,age:post.age}});

    }
    catch(err){

        res.status(500).json({message: "internal server error", error: err.message});

    }

}

// read all post

const getPosts = async (req,res)=>{
    try{
        const getposts = await Post.find();
        res.status(200).json(getposts);
    }
    catch(err){

        res.status(500).json({message:"Internal server error", error: err.message});

    }
}


//update datas

const updatePost = async (req,res)=>{
    try{

        //check the basic validations
        if(Object.keys(req.body) === 0){
            res.status(400).json({message:"no datas are provided"})
        }

        const post = await Post.findByIdAndUpdate(req.params.id, req.body,{new:true});

        if(!post) return res.status(404).json({message:"post not found"});

        res.status(200).json({message:"post succesfully updated",post});

    }
    catch(err){

        res.status(500).json({message:"Internal server Error", error:err.message});

    }
}
const deletePost = async (req,res)=>{
    try{
        const post = await Post.findByIdAndDelete(req.params.id);

        if(!post){
            return res.status(404).json({message:"Product not found"});
        }

        res.status(200).json({message:"post deleted successfully"});

    }
    catch(err){
        res.status(500).json({message:"Internal server error"});
    }
}
export{
    createPost,
    getPosts,
    updatePost,
    deletePost
}