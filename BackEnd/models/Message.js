const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const messageShema = new Schema({
    
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    shopEmail: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
})

const Message = mongoose.model('Message',messageShema);
module.exports = Message;