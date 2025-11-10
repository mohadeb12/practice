const User = require('./user.model')
const bcrypt = require('bcryptjs');

const createUser = async (req,res) =>{
    const {name, email, password} = req.body
    
    try{
        const haspassword= await bcrypt.hash(password,10);
        const uesr = new User({name, email, password: haspassword});
        const saveUser = await uesr.save();
        res.status(201).json(saveUser);
        
    }catch(err) {
        res.status(500).json({message: err.message});

    }

};

const loginUser = async (req,res) =>{
    const {email,password} = req.body
    try{
        const uesr= User.findOne({email});
        if(!uesr){
            res.status(404).json({message: 'user not found'});
        }
        const isMatch = await bcrypt.compare(password, uesr.password);
        if(!isMatch){
            res.status(400).json({message : 'invalid password'});
        }
        res.status(200).json({message: 'login successful'})
    }catch (err){
        res.status()
    }
}

const getAlluser = async (req, res) => {
    try {
        const allData = await User.find();
        if(!allData){
            return res.status(404).json({message : 'user not found '})
        }
        res.status(200).json(allData);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

module.exports = {createUser,loginUser, getAlluser};







