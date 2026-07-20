import mongoose from 'mongoose';


const mongoURI = "mongodb+srv://ruti058327_db_user:QNmgwOh71889LLoO@ruti.ob6edd0.mongodb.net/?appName=ruti";


export const connectToDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB Atlas successfully!");
    } catch (error) {
        console.error("Error connecting to MongoDB Atlas:", error.message);
        process.exit(1); 
    }
};