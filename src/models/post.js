import mongoose from "mongoose"

const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Author is required']
    }
}, {
    timestamps: true
})

const Post = mongoose.model('Post', postSchema)

export {Post}