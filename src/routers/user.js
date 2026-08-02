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

router.route('/users')
    .post(createUser)
    .get(getUsers)

router.route('/users/:id')
    .get(getUser)
    .delete(deleteUser)
    .put(updateUser)

router.route('/users/:authorId/posts')
    .get(getUserPosts)

export {router}