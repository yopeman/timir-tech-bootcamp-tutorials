import express from 'express'
import {
    createPost,
    getPost,
    getPosts,
    updatePost,
    deletePost
} from '../controllers/post.js'

const router = express.Router()

router.route('/posts')
    .post(createPost)
    .get(getPosts)

router.route('/posts/:id')
    .put(updatePost)
    .get(getPost)
    .delete(deletePost)

export {router}