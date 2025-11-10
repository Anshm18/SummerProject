const {addMessages,getAllMessage}= require('../controller/messageController');

const router = require("express").Router();

router.post("/addmsg",addMessages);
router.post("/getmsg",getAllMessage);

module.exports=router;