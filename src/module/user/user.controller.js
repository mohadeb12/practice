const User = require('./user.model')

const createUser = async (req,res) =>{
    
    try{
        const uesr = new User(req.body);
        const saveUser = await uesr.save();
        res.status(201).json(saveUser);
        
    }catch(err) {
        res.status(500).json({message: err.message});

    }

};

const getAllData = async (req, res) => {
    try {
        const allData = await User.find();
        res.status(200).json(allData);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

module.exports = {createUser, getAllData};


// const User = require('./user.model');

// const createUser = async (req, res) => {
//   try {
//     const user = new User(req.body);    
//     const saveUser = await user.save();
//     res.status(201).json(saveUser);
//   } catch (err) {
//     res.status(500).json({ message: err.message });    
//   }
// };

// module.exports = { createUser };





