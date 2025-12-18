import mongoose from "mongoose"

//Function to connect db

const connectDB = async () => {
    mongoose.connection.on("connected", () =>console.log('Database Connected'))

    await mongoose.connect(`${process.env.MONGODB_URI}/jon-portal`)

}

export default connectDB