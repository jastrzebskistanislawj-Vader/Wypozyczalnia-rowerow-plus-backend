const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const bikeSchema = new Schema({
    code:{
        unique: true,
        type: String
    },
    name: String,
    type: String,
    model: String,
    status: String,
    info: String,
})

const Bike = mongoose.model('Bike',bikeSchema);
module.exports = Bike;