const messageModel = require('../model/messageModel');

module.exports.addMessages = async(req,res,next)=>{
    try{
        const {from,to,message} = req.body;
        //sending messages to database
        const data = await messageModel.create({
            massage:{text:message},
            users: [from,to],
            sender : from,
        });
        if(data) return res.json({msg:"Message Added succesfully"});
        return res.json({msg:"Failed to add message to Database"});
        
    }catch(er){
        next(er);
    }
};  
module.exports.getAllMessage = async(req,res,next)=>{
    //geting all messages from database to show in message section
    try{
        const {from,to} = req.body;
        const messages = await messageModel.find(
            {          //where users array contain both from and to 
                users:{
                    $all:[from,to],
                },
            }
        ).sort({updatedAt : 1});

        const projectMessages = messages.map((msg)=>{
            return {
                  fromSelf: msg.sender.toString()===from,
                  message: msg.massage.text,
            };
        });
        res.json(projectMessages);

    }catch(err){
        next(err);
    }
};