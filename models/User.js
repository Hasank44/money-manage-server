const { Schema, model } = require('mongoose');

const userSchema = new Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        trim: true
    },
    password:{
        type: String,
        required: true
    },
    balance:{
        type: Number,
    },
    income:{
        type: Number,
    },
    expense:{
        type: Number,
    },
    transactions:{
        type: [{
            type: Schema.Types.ObjectId,
            ref: 'Transaction'
        }]
    }
},{
    timestamps: true
});

const User = model('User', userSchema);
module.exports = User;