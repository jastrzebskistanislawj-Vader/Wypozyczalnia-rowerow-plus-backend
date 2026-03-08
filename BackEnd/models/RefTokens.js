const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const RefTokenSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, RefToken: 'User' },
    token: String
})

const RefToken = mongoose.model('RefToken',RefTokenSchema);
module.exports = RefToken; 