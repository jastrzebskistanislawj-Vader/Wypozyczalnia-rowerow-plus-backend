const express = require('express')
const router = express.Router()
const createError = require('http-errors')
const User = require('../models/User')
const { json } = require('express')

router.get('/profile',(req,res ) =>{
    
    res.status(200).send({ 
        message: 'Successfully logout', 
        user: req.user
    })

})


module.exports = router