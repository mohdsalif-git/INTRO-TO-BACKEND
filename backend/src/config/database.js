import mongoose from 'mongoose';

const connectDB = async () =>{
    try{
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`MongoDB connected successfully: ${connectionInstance.connection.host}`);
        
    }
    catch(err){

        console.log("mongoDB connection failed", err);
        process.exit(1);

    }
}

export default connectDB;
