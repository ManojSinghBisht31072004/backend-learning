const express = require('express');
const authController =  require("../controllers/auth.controller")

const router = express.Router()

 
/* POST  /api/auth/register  */  
// this is test route api to check the entry of user
router.post("/register",authController.registerUser)


module.exports = router