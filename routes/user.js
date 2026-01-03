// to create router
// router is needed and
//and route ke liye express framework ka instance chahiye

const express= require("express");
const router = express.Router(); // import router

const {login, signup} = require("../Controllers/Auth") ;

 router.post("/login", login);
router.post("/signup", signup);

module.exports = router;

