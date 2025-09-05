const userRoute = require("./userRoute");
const transactionRoute = require('../routes/TransactionRoute');

const routes = [
    {
        path: '/api/users',
        handler: userRoute
    },
    {
        path:'/api/transaction',
        handler: transactionRoute
    }
]

module.exports = app =>{
    routes.forEach(route => {
        if( route.path === '/' ){
            app.get(route.handler);
        } else {
            app.use(route.path, route.handler);
        }
    });
}