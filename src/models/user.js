import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    profile: {
        firstName: String,
        lastName: String,
        bio: String
    }
}, {
    timestamps: true
})

const User = mongoose.model('User', userSchema)

export {User}