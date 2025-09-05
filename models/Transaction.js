const { Schema, model } = require('mongoose');

const transactionSchema = new Schema({
    amount:{
        type: Number,
        required: true
    },
    type:{
        type: String,
        required: true
    },
    note:{
        type: String,
        required: true,
        maxLength: 15,
    },
    author:{
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
},{
    timestamps:true
});

const Transaction = model('Transaction', transactionSchema);
module.exports = Transaction;