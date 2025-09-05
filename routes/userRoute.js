const router = require("express").Router();

const {
     register, login, getAllUser, meGetController
} = require("../controllers/userController");

router.get('/', getAllUser);
router.get('/me', meGetController);
router.post('/register', register);
router.post('/login', login);


module.exports = router;