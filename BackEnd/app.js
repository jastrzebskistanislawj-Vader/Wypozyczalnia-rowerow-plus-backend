const express = require('express')
const morgan = require('morgan')
const createError = require('http-errors')
require('dotenv').config()
require('./helpers/init_mongodb')
const { verifyAccessToken } = require('./helpers/jwt_helper')
var cors = require('cors')

const AuthRoute = require('./Routes/Auth.route')
const UserRoute = require('./Routes/User.route')
const BikeRoute = require('./Routes/Bike.route')

const app = express()
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get('/',verifyAccessToken, async (req, res, next) => {
    res.send("hellow World !")
})

app.use('/auth',AuthRoute)
app.use('/user',verifyAccessToken,UserRoute)
app.use('/bike',verifyAccessToken,BikeRoute)

app.use(async (req, res, next) => {
    next(createError.NotFound())
})

app.use((err, req, res, next) => {
    res.status(err.status || 500)
    res.send({
        error: {
            status: err.status || 500,
            message: err.message,
        }
    })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})