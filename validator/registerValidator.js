 const validator = require('validator');

const validate = user =>{
    let error = {};

    // name validation
    if(!user.name){
        error.message = "Please enter your name";
    }

    // email validation
    if(!user.email){
        error.message = "Please enter your email";
    } else if(!validator.isEmail(user.email)){
        error.message = "Please enter a valid email";
    };

    // password validation
    if(!user.password){
        error.message = "Please enter your password";
    } else if(user.password.length < 8){
        error.message = "Password must be at least 8 characters";
    };

    // confirm password validation
    if(!user.confirmPassword){
        error.message = "Please enter your confirm password";
    } else if(user.password !== user.confirmPassword){
        error.message = "Password and confirm password do not match";
    };

    return {
        error,
        isValid: Object.keys(error).length === 0
    };
};

module.exports = validate;