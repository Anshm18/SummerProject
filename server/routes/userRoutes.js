
const { register,login, setAvatar,getAvatar, getAllUsers } = require("../controller/userController");

const router = require("express").Router();
//on post rqst on /register evaluate register fun
router.post('/register',register);
//on post rqst on /login evalute login fun
router.post('/login',login);

router.post('/setAvatar/:id',setAvatar);
router.get('/getAvatar/:id',getAvatar);
router.get('/allusers/:id',getAllUsers)
module.exports=router;

