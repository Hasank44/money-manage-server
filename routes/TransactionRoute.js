const router = require('express').Router();
const isAuthentication = require('../config/isAuthenticate');
const {
    transactionGetController, transactionPostController, transactionGetOneController,
     transactionUpdateController, transactionDeleteController
} = require('../controllers/TransactionController');

router.get('/', isAuthentication, transactionGetController);
router.get('/:transactionId', isAuthentication, transactionGetOneController);
router.post('/add', isAuthentication, transactionPostController);
router.put('/:transactionId', isAuthentication, transactionUpdateController);
router.delete('/:transactionId', isAuthentication, transactionDeleteController);

module.exports = router;
