
const validate = Transaction =>{
 let error = {}

    if(!Transaction.amount){
        error.message = 'Please Enter Your Amount';
    }
    if(!Transaction.type){
        error.message = 'Please Enter Your Type';
    }
    if(!Transaction.note){
        error.message = 'Please Enter Your Note';
    } else if(Transaction.note.length > 15){
        error.message = 'Note are max-length 15';
    }

    return{
        error,
        isValid: Object.keys(error).length === 0
    }
};

module.exports = validate;