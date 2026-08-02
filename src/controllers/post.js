import {Post} from '../models/post.js'

const createPost = async (req, res) => {
    const {title, content, authorId} = req.body
    if (!authorId) {
        res.json({message: 'authorId are required!'})
    }

    try {
        const newPost = await Post.create({
            title, content, author: authorId
        })
        res.json(newPost)
    } catch (err) {
        res.json({message: `Error: ${err.message}`})
    }
}

const updatePost = async (req, res) => {
    const {id} = req.params
    const data = req.body

    try {
        const updatedPost = await Post.findByIdAndUpdate(id, data, {new:true})
        res.json(updatedPost)
    } catch (err) {
        res.json({message: `Error: ${err.message}`})
    }

}

const deletePost = async (req, res) => {
    const {id} = req.params
    try {
        await Post.findByIdAndDelete(id)
        res.json({message: 'Post deleted'})
    } catch (err) {
        res.json({message: `Error: ${err.message}`})
    }
}

const getPost = async (req, res) => {
    const {id} = req.params
    try {
        const post = await Post.findById(id)
        res.json(user)
    } catch (err) {
        res.json({message: `Error: ${err.message}`})
    }
}

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
        res.json(posts)
    } catch (err) {
        res.json({message: `Error: ${err.message}`})
    }
}

const getUserPosts = async (req, res) => {
    const {authorId} = req.params

    try {
        const posts = await Post.find({author: authorId}).populate('author', 'username email')
        res.json(posts)
    } catch (err) {
        res.json({message: `Error: ${err.message}`})
    }
}

export {
    createPost,
    updatePost,
    deletePost,
    getPost,
    getPosts,
    getUserPosts
}