const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bcrypt = require('bcrypt')

const userSchema = new Schema({
    fname: String,
    lname: String,
    email: {
        unique: true,
        type: String
    },
    password: String,
    admin: Boolean,
})

userSchema.pre('save',async function (next) {
    try {
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(this.password, salt)
        this.password = hashedPassword
        next()
    } catch (error) {
        next(error)
    }
})

userSchema.methods.isValidPassword = async function(password){
    try {
        return await bcrypt.compare(password,this.password)
    } catch (error) {
        throw error
    }
}

const User = mongoose.model('User',userSchema);
module.exports = User;