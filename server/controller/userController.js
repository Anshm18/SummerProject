const User = require("../model/userModel");
//for password encryption use bcrypt
const bcrypt = require("bcrypt");
const multiavatar = require('@multiavatar/multiavatar');
const axios = require("axios");

//register controll

module.exports.register = async(req,res,next)=>{
    try{
        const {username,email,password} = req.body;
    
        const usernameCheck = await User.findOne({username});
        if(usernameCheck){
         return res.json({msg:"Username already used",status:false});
        }
     
        const emailCheck = await User.findOne({email});
        if(emailCheck){
         return res.json({msg: "Email already used",status:false});
        }
        //encrpting the password
        const hashedPassword = await bcrypt.hash(password,10);
        
        //creating user and sending data to DB(mongoDb)
        const user = await User.create({
          email,
          username,
          password:hashedPassword,
        });
    
        //deleting original password
        delete User.password;
        return res.json({status:true,user});
        
    } catch(err){
        next(err);
    }
    };

//login controll

module.exports.login = async(req,res,next)=>{
    try{
        const {username,password} = req.body;
    
        const user = await User.findOne({username});
        //if user not found in DB
        if(!user){
         return res.json({msg:"Incorrect username or password",status:false});
        }
        //mathcing password
        const isPasswordValid = await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.json({msg:"Incorrect username or password",status:false});
        }
        //delete password fetched in user
        delete user.password;
        return res.json({status:true,user});
    
    } catch(err){
        next(err);
    }
};

module.exports.setAvatar = async(req,res,next)=>{
    try{
        const userId = req.params.id;
        const avatarImage = req.body.image;
        const userData = await User.findByIdAndUpdate(userId,{
            isAvatarImageSet:true,
            avatarImage,
        });
        //sending response to rqst
     res.json({isSet:userData.isAvatarImageSet,image:userData.avatarImage});

    }catch(err){
        console.log(err)
    }
}

module.exports.getAvatar = async (req, res, next) => {
  try {
    const avatarId = req.query.avatarId || req.params.id; // works with either ?avatarId=123 or /avatar/123
    console.log("Generating avatar for ID:", avatarId);

    if (!avatarId) {
      return res.status(400).send("avatarId is required");
    }

    // Generate SVG directly using the package
    const svg = multiavatar(avatarId);

    // Send the SVG response
    res.setHeader('Content-Type', 'image/svg+xml');
    res.send(svg);

  } catch (error) {
    console.error("Error generating avatar:", error.message);
    res.status(500).send("Error generating avatar");
  }
};


module.exports.getAllUsers = async(req,res,next)=>{
    try{
        const users = await User.find({_id:{$ne:req.params.id}}).select([
            //selecting only required deatils from Database 
            "email",
            "username",
            "avatarImage",
            "_id"
        ]);
        return res.json(users);
    } catch(err){
        next(err);
    }
    
}
