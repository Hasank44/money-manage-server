const registerValidator = require('../validator/registerValidator');
const loginValidator = require('../validator/loginValidator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.getAllUser = async (req, res) => {
    try {
        const users = await User.find({});
        if (users.length > 0) {
            return res.status(200).json({
                message: 'All users retrieved successfully',
                users
            });
        } else {
            return res.status(404).json({
                message: 'No users found'
            });
        };
    } catch (error) {
        return res.status(500).json({
            message: 'Server Error Occurred',
            error: error.message
        });
    };
};

exports.meGetController = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(401).json({ message: "Authorization header missing or invalid" });
    };
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    };
    const decoded = jwt.verify(token, process.env.SECRET);
    if (!decoded._id) {
      return res.status(403).json({ message: "Invalid token payload" });
    };
    const user = await User.findById(decoded._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    };
    res.json(user);
  } catch (err) {
    console.error("Error in meGetController:", err.message, err.stack);
    res.status(403).json({ message: "Invalid or expired token" });
  };
};

// user register control
exports.register = (req, res) => {
    const { name, email, password, confirmPassword } = req.body;
    const validate = registerValidator({ name, email, password, confirmPassword });

    try {
        if(!validate.isValid){
            return res.status(400).json( validate.error );
        } else{
            User.findOne({email})
            .then(( user )=>{
                if(user){
                    return res.status(400).json({
                        message:'Email Already Exist'
                    });
                };
            bcrypt.hash(password, 11, ( err, hash )=>{
                if(err){
                    return res.status(500).json({
                        message:'Server Error Occurred'
                    });
                }
                let user = new User({
                    name,
                    email,
                    password:hash,
                    balance: 0,
                    income: 0,
                    expense: 0,
                    transactions:[]
                    });

                user.save()
                .then( user =>{
                    return res.status(201).json({
                        message:'Account Created Successfully',
                        user
                    });
                }).catch( err =>{
                    return res.status(500).json({
                    message:'Server Error Occurred',
                    err
                    });
                })
            });
            })
            .catch(( err )=>{
                return res.status(500).json({
                    message:'Server Error Occurred',
                    err
                });
            });
        };
    } catch (error) {
        return res.status(500).json({
            message:'Register Failed'
        });
    };
};

// user login control
exports.login = ( req, res ) =>{
    const { email, password } = req.body;
    const validate = loginValidator({ email, password });

    try {
        if( !validate.isValid){
            return res.status(400).json( validate.error );
        };
        User.findOne({email})
        .then( user =>{
            if(!user){
                return res.status(400).json({
                    message:'Email Not Exist'
                });
            };
        bcrypt.compare( password, user.password, ( error, result ) =>{
            if(error){
                return res.status(500).json({
                    error
                });
            };
            if(!result){
                return res.status(500).json({
                    message:'Incorrect Password'
                });
            };
        const JwtSecret = process.env.SECRET;
        let token = jwt.sign({
            _id: user._id,
            name: user.name,
            email: user.email,
            balance: user.balance,
            income: user.income,
            expense: user.expense,
            transactions: user.transactions
        },JwtSecret, {
            expiresIn:'24h'
        });

        return res.status(200).json({
            message:'Login Successfully',
            token:`Bearer ${token}`
            });
        });
        }).catch( err =>{
            return res.status(400).json({
                message:'Account Not Found',
                err
            });
        });
    } catch (error) {
        return res.status(500).json({
            message:'Login Failed'
        });
    }
};