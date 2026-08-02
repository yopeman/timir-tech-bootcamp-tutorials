import {User} from '../models/user.js'

const createUser = async (req, res) => {
    const {username, firstName, lastName, email, password, bio} = req.body
    
    try {
        const newUser = await User.create({
            username,
            email,
            password,
            profile: {
                firstName,
                lastName,
                bio
            }
        })

        const user = newUser.toObject()
        delete user.password

        res.status(201).json(user)
    } catch (err) {
        res.status(500).json({message: `Error: ${err.message}`})
    }
}

const updateUser = async (req, res) => {
    const {id} = req.params
    const data = req.body

    try {
        const updatedUser = await User.findByIdAndUpdate(id, data, {new:true})
        res.status(200).json(updatedUser)
    } catch (err) {
        res.status(500).json({message: `Error: ${err.message}`})
    }
}

const deleteUser = async (req, res) => {
    const {id} = req.params
    try {
        await User.findByIdAndDelete(id)
        res.status(200).json({message: 'User deleted'})
    } catch (err) {
        res.status(500).json({message: `Error: ${err.message}`})
    }
}

const getUser = async (req, res) => {
    const {id} = req.params
    try {
        const user = await User.findById(id)
        res.status(200).json(user)
    } catch (err) {
        res.status(500).json({message: `Error: ${err.message}`})
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (err) {
        res.status(500).json({message: `Error: ${err.message}`})
    }
}

export {
    createUser,
    updateUser,
    deleteUser,
    getUser,
    getUsers
}