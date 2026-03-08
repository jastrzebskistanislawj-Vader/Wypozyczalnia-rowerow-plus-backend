const JWT = require('jsonwebtoken')
const createError = require('http-errors')
const User = require('../models/User')
const RefTokens = require('../models/RefTokens')
const { token } = require('morgan')

module.exports = {
    paramMiddleware: (role) => {
        return (req, res, next) => {
            try {
                console.log('ROLE:-----------------------',role)
                if(role === 'admin' && req.user.admin === false) throw createError.Unauthorized()
                if(role === 'user' && req.user.admin === true) throw createError.Unauthorized()
                next()
            } catch (error) {
                next(error)
            }
        }
      }
}