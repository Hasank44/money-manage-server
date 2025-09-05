const express = require('express');
const app = express();
const passport = require('passport');
const morgan = require('morgan');
const helmet = require('helmet');
require ('dotenv').config(); // import and configure dotenv
require('./config/connectDatabase'); // connect to the database
const cors = require('cors');
const PORT = process.env.PORT || 3000;

// jwt
app.use(passport.initialize());
require('./config/passportJwt')(passport);

// Middlewares
const Middlewares = [
    helmet(),
    express.json(),
    cors(),
    morgan('dev'),
]
app.use(Middlewares);

// Routes
const setRoutes = require('./routes/routes');
setRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});