const JWT = require('jsonwebtoken')
const createError = require('http-errors')
const User = require('../models/User')
const RefTokens = require('../models/RefTokens')
const { token } = require('morgan')

module.exports = {
    signAccessToken: (user) => {
        return new Promise((resolve,reject) => {
            const payload = {
                fname: user.fname,
                lname: user.lname
            }
            const secret = process.env.ACCESS_TOKEN_SECRET
            const option = {
                expiresIn: "15d",
                issuer: 'pickurpage.com',
                audience: user.id
            }
            JWT.sign(payload, secret, option, (err, token) =>{
                if(err) {
                    console.log(err.message)
                    reject(createError.InternalServerError())
                } 
                resolve(token)
            })
        })
    },
    verifyAccessToken: (req, res, next) => {
        if(!req.headers['token']) return next(createError.Unauthorized())
        const token = req.headers['token']

        JWT.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, payload) => {
            if(err){
                const message = err.name === 'JsonWebTokenError' ? 'Unautorized' : err.message
                return next(createError.Unauthorized(message))
            }

            
                const user = User.findById(payload.aud,(err,us)=>{
                if(err) next(createError.Unauthorized())
                else if(us){
                    us.password = null
                    req.user = us
                    req.payload = payload
                    return next() 
                }else{
                    return next(createError.Unauthorized())
                }
                });
            
        })
    },
    signRefreshToken: (userId) => {
        return new Promise((resolve,reject) => {
            const payload = {}
            const secret = process.env.REFRESH_TOKEN_SECRET
            const option = {
                expiresIn: "1y",
                issuer: 'pickurpage.com',
                audience: userId
            }
            JWT.sign(payload, secret, option, (err, token) =>{
                if(err) {
                    console.log(err.message)
                    reject(createError.InternalServerError())
                }
                resolve(token)
            })
        })
    },
    verifyRefreshToken: (refreshToken) => {
        return new Promise((resolve,reject) => {
            JWT.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err,payload) =>{
                if(err) return reject(createError.Unauthorized())
                const userId = payload.aud
                resolve(userId)
            })
        })
    }
}