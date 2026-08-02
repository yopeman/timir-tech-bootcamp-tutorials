import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config()

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Database connected!')
    } catch (err) {
        console.log(`Error: ${err}`)
    }
}

export {connectDB}