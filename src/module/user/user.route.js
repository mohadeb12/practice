
const express = require('express');
const {createUser, getAllData} = require('./user.controller');
const router = express.Router();

router.post('/create', createUser);
router.get('/get', getAllData );

module.exports = router;





// const express = require('express');
// const { createUser } = require('./user.controller');
// const router = express.Router();

// router.post('/create', createUser);

// module.exports = router;





