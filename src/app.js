import express from 'express'
import { connectDB } from './config/database.js'
import {router as userRouter} from './routers/user.js'
import {router as postRouter} from './routers/post.js'

connectDB()

const app = express()

app.use(express.json())
app.use('/api/users', userRouter)
app.use('/api/posts', postRouter)

export {app}