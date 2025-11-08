const express = require('express');
const router = express.Router();
const allRoute = require('./src/module/user/user.route')


router.use('/user', allRoute);

module.exports = router;






// const express = require('express');
// const router = express.Router();

// const userRoute = require('./src/module/user/user.route');

// router.use('/user', userRoute);

// module.exports = router;





