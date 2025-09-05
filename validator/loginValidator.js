const validator = require('validator');

const validate = user =>{
    let error = {};

    // email validation
    if(!user.email){
        error.message = 'Please enter your email';
    } else if(!validator.isEmail(user.email)){
        error.message = 'Please enter a valid email';
    };

    // password validation
    if(!user.password){
        error.message = 'Enter your password';
    }

    return {
        error,
        isValid: Object.keys(error).length === 0
    };
};

module.exports = validate;