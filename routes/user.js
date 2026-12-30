// this is view in routes ,wo bussiness logic kahan pr request laga raha ha ,like post or data kon sa bhaja ga schema wala
const express = require('express');
const router = express.Router();
const {create,getUsers,editUser,deleteUser,getSingleUser} = require('../controllers/user');
// koi chez create karho to post ki request use karta hain.post ka ander kuch bhi likh sakta hain
//  /create ,ka bad wala create controller sa ae raha ha .
router.post('/create',create)
router.get('/users',getUsers)
router.patch('/users/:id',editUser)
router.delete('/users/:id',deleteUser)
router.get('/users/:id',getSingleUser)

module.exports = router