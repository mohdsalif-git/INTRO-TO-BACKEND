import dotenv from 'dotenv';
import connectDB from './config/database.js';
import app from './app.js';
import dns from 'dns';
import User from './models/user.model.js';

dns.setServers(["1.1.1.1", "8.8.8.8"]);


dotenv.config({
    path: './.env'
});

app.get('/', (req,res) =>{
   res.send("backend course");
})

// app.get('/api/product',  async (req,res) =>{

//     try{
//         const users = await user.find({});
//         res.status(200).json(users);

//     }
//     catch(err){
//         res.status(500).json({message: "Internal server error"});
//     }
    

// })
// app.post('/api/product', async (req,res) =>{
//     try{
//         const {name, email, password} = req.body;
//         const newUser = new user({
//             name,
//             email,
//             password
//         });
        

//     }
//     catch(err){

//         res.status(500).json({message: "Internal server error"});
//     }
// }
const startServer = async ()=>{

    try{
        await connectDB();
        app.on('error', (err) => {
            console.log("error", err);
            throw err;
        });
        app.listen(process.env.PORT || 8000, ()=>{
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
            console.log( `use the browser link http://localhost: ${process.env.PORT || 8000}`)
        });
    }
    catch(err){
        console.log("Error starting server", err);

    }
};

startServer();

