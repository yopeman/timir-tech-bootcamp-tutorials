import express from 'express'
import {
    createPost,
    getPost,
    getPosts,
    updatePost,
    deletePost
} from '../controllers/post.js'

const router = express.Router()

router.route('/')
    .post(createPost)
    .get(getPosts)

router.route('/:id')
    .put(updatePost)
    .get(getPost)
    .delete(deletePost)

export {router}