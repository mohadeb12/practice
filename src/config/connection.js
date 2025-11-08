const mongoose = require('mongoose');
const {MONGO_URI} = require('./envConfig');
require('dotenv').config();

const connectdb = async ()=>{
    try{
        await mongoose.connect(MONGO_URI);
        console.log("Database connect successful.");
    }catch(err){
        console.log("Database connetion is faild.", err.message);
        process.exit(1);
    }
};

module.exports = connectdb;



// const mongoose = require('mongoose');
// const { MONGO_URI } = require('./envConfig');

// const connectdb = async () => {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log(" Database connection successful");
//   } catch (err) {
//     console.log(" Database connection failed", err.message);
//     process.exit(1);
//   }
// };

// module.exports = connectdb;





