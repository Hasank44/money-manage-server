const mongoose = require('mongoose');

const url = process.env.DB_URL;
mongoose.connect(url, {})
    .then(() => {
        console.log('Database connected');
    })
    .catch((err) =>{
        console.log('Database connection failed');
        console.log(err);
    });