
const express = require('express');
const {createUser,loginUser, getAlluser} = require('./user.controller');
const router = express.Router();

router.post('/create', createUser);
router.post('/login',loginUser);
router.get('/get-user', getAlluser );


module.exports = router;










