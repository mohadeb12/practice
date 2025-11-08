
const mongoose = require('mongoose');

const schemaUser = new mongoose.Schema({
    name : String,
    roll : String,
    class : String
});

const User = mongoose.model('User',schemaUser);
module.exports = User;




// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   name: String,
//   roll: Number,
//   class: String
// });

// const User = mongoose.model('User', userSchema);

// module.exports = User;


