const express = require('express')
const router = express.Router()
const createError = require('http-errors')
const User = require('../models/User')
const RefTokens = require('../models/RefTokens')
const {signAccessToken, signRefreshToken, verifyRefreshToken} = require('../helpers/jwt_helper')
const { verify } = require('jsonwebtoken')

router.post('/register', async(req, res, next) => {
    try {
        const {email, password, fname, lname} = req.body
        if(!email || !password) throw createError.BadRequest()
        
        const doesExist = await User.findOne({email: email})
        if(doesExist) throw createError.Conflict(`${email} is already exist`)
        
        const user = new User({email, password, fname, lname, admin:false})
        const savedUser = await user.save()
        const accessToken = await signAccessToken(savedUser)
        const refreshToken = await signRefreshToken(savedUser.id)
        res.send({accessToken, refreshToken})

    } catch (error) {
        next(error)
    }
})

router.post('/login', async(req, res, next) => {
    try {
        const {email, password} = req.body
        const user = await User.findOne({email: email})
        if(!user) throw createError.NotFound("User not registred")

        const isMatch = await user.isValidPassword(password)
        if(!isMatch) throw createError.Unauthorized('Username/password not valid')

        const accessToken = await signAccessToken(user)
        const refreshToken = await signRefreshToken(user.id)

        const RToken = new RefTokens({userId:user.id,token:refreshToken})
        const saveToken = RToken.save()
        if (!saveToken) throw createError.InternalServerError()

        res.send({token:accessToken,admin:user.admin,refreshToken})
    } catch (error) {
        next(error)
    }
})


router.post('/refresh-token', async(req, res, next) => {
    try {
        const {refreshToken} = req.body
        if(!refreshToken) throw createError.BadRequest()

        const refToken = await RefTokens.findOne({token: refreshToken})
        if (!refToken) throw createError.Unauthorized()

        const userId = await verifyRefreshToken(refreshToken)
        const accessToken = await signAccessToken(req.user)
        const newRefToken = await signRefreshToken(req.user.id)

        const updatedToken = await RefTokens.findOneAndUpdate({ token: refreshToken }, { token: newRefToken }, { new: true })
        if (!updatedToken) throw createError.InternalServerError()

        res.send({accessToken, refreshToken: newRefToken})
    } catch (error) {
        next(error)
    }
})

router.post('/logout', async(req, res, next) => {
    try {
        const {refreshToken} = req.body
        if(!refreshToken) throw createError.BadRequest()
        const userId = await verifyRefreshToken(refreshToken)

        const removeToken = await RefTokens.remove({userId,token: refreshToken})
        if (!removeToken) throw createError.Unauthorized()

        res.status(200).send({ message: 'Successfully logout' })
    } catch (error) {
        next(error)
    }
})




module.exports = router