import express from 'express'
import {
    createUser,
    getUsers,
    getUser,
    deleteUser,
    updateUser,
} from '../controllers/user.js'
import { getUserPosts } from '../controllers/post.js'

const router = express.Router()

router.route('/')
    .post(createUser)
    .get(getUsers)

router.route('/:id')
    .get(getUser)
    .delete(deleteUser)
    .put(updateUser)

router.route('/:authorId/posts')
    .get(getUserPosts)

export {router}