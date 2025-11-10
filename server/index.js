const exrpress = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const userRoutes = require('./routes/userRoutes');
const messageRoute = require("./routes/messagesRoute");
const app = exrpress();
const socket = require("socket.io");

require("dotenv").config();

//To use cors everwhere in program
app.use(cors());
app.use(exrpress.json());

// This line is telling the Express application (app) to use the routes defined in the userRoutes variable for any requests that start with /api/auth same for messageRoute
app.use("/api/auth",userRoutes);
app.use("/api/messages",messageRoute);

app.get('/',(req,res)=>{
    res.json("Hello");
})

mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
}).then(()=>{
    console.log("DB connection Succesfull")
}).catch((err)=>{
    console.log(err.message);
})
const port = process.env.PORT || 5000;

const server = app.listen(port,()=>{
    console.log(`Server Started on PORT ${port}`);
})


//Estabilishing socket connections

const io = socket(server,{
    cors: {
        origin :"http://localhost:3000",
        credential:true,
    },
});

global.onlineUsers = new Map();

io.on("connection",(socket)=>{
    //save current socket object gloablly in chatSocket
    global.chatSocket=socket;
    socket.on("add-user",(userId)=>{
        //Add user id and socket id of Current socket-client as client execute add-user event
        onlineUsers.set(userId,socket.id);
    });
            //as a socket execute send-msg event with data(to,msg) run this callback fun
        socket.on("send-msg",(data)=>{
            //extract Recievers socket id from online users
            const sendUserSocket = onlineUsers.get(data.to);
            if(sendUserSocket){
                //if Reciver id is recieved then emit them msg-recieve event with msg(data.msg)
                socket.to(sendUserSocket).emit("msg-recieve",data.message);
            }
        })
});




