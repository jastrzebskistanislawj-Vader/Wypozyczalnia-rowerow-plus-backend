const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const rentSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    bikeId: { type: Schema.Types.ObjectId, ref: 'Bike' },
    dateStart: Date,
    dateEnd: Date
})

const Rents = mongoose.model('Rents',rentSchema);
module.exports = Rents;