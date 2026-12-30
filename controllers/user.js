// this is controller ,yahan sara business logic likha jata ha ,yahan sa model ka data le kar view ma bheja jata ha
const { StatusCodes } = require('http-status-codes'); //is ka lia first npm install http-status-codes karna parta ha is ki help sa ap ko errors code 202,500 yad kana ki zarorat nhi parte 
const User = require('../models/User');
const bcrypt = require('bcryptjs'); //is ka lia first npm install bcryptjs karna parta ha is ki help sa ap password ko encrypt kar sakta ha
// colon : sa pehla wala first name kuch bhi ho dakta ha jesa pehla name pr asani ka lia firstName likha ha 
const create = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10); //password ko encrypt karna ka lia 10 rounds ka use kar raha ha hash is a built in function
    const registeredUser = User.create({
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: hashedPassword
    });
    try {
    res.status(StatusCodes.CREATED).json({
        success: true,
        msg: "user created successfully",
        registeredUser
    })

    }
    catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error,plz try again after solving server issues;",
        })
    }
}

const getUsers = async (req, res) => {
    const users = await User.find({})
    try {

        res.status(StatusCodes.OK).json({
            success: true,
            message: "getting all users",
            users
        })

    }
    catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error,plz try again after solving server issues;",
        })
    }
}
const getSingleUser = async (req, res) => {
    // const users = await User.find({})
    try {
        const id = req.params.id
        console.log(id)
        const user = await User.findById(id)

        res.status(StatusCodes.OK).json({
            success: true,
            message: "getting single user", user
        })

    }
    catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error,plz try again after solving server issues;",
        })
    }
}
const editUser = async(req, res) => {
    try {
        const id = req.params.id
        const body = req.body
        const editedUser = await User.findByIdAndUpdate(id,body,{new:true})
        res.status(StatusCodes.OK).json({
            success: true,
            message: "user edited successfully",
            editedUser
        })

    }
    catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error,plz try again after solving server issues;",
        })
    }
}
const deleteUser = async (req, res) => {
    try {
        const id = req.params.id
        const deleteUser = await User.findByIdAndDelete(id)
        res.status(StatusCodes.OK).json({
            success: true,
            message: `user with id ${id} deleted successfully`,
            deleteUser
        })

    }
    catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error,plz try again after solving server issues;",
        })
    }
}




module.exports = { create, getUsers, editUser, deleteUser, getSingleUser }