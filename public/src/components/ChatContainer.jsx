import React,{useState,useEffect, useRef} from 'react';
import styled from 'styled-components';
import Logout from './Logout';
import ChatInput from './ChatInput';
import Messages from './Messages';
import axios from 'axios';
import { getAllMessageRoute, sendMessageRoute } from '../utils/APIRoutes';

export default function ChatContainer({currentChat, currentUser, socket}) {
       
           const [messages,setMessages]=useState([]);
           const [recievedMessage,setRecievedMessage]=useState(null);
           const scrollRef = useRef();
        
         //this useEffect will run whenever current chat is changed
         useEffect(() => {
          //fetch all messages between currentUser and currentChat
          const fetchMessages = async () => {
              if (currentUser && currentChat) {
                  const response = await axios.post(getAllMessageRoute, {
                      from: currentUser._id,
                      to: currentChat._id,
                  });
                //store all messages
                //this data have two field fromSelf(boolean),message(msg)
                  setMessages(response.data);
              }
          };
          fetchMessages();
      }, [currentChat]); 
       

         const handleSendMsg = async(msg) => {
          await axios.post(sendMessageRoute,{
            from:currentUser._id,
            to:currentChat._id,
            message:msg,
          });
          //after sending msg to server also emit send-msg event for socket and send credentials
          socket.current.emit("send-msg",{
            to:currentChat._id,
            from:currentUser._id,
            message:msg,
          });

          const msgs = [...messages];//copying current state of messages to array
          msgs.push({fromSelf:true, message:msg});//pushing new messages to to msgs array
          setMessages(msgs);  //updating state with new array
        };

        useEffect(()=>{
          if(socket.current){
            socket.current.on("msg-recieve",(msg)=>{
              setRecievedMessage({fromSelf:false,message:msg});
            });
          }
        },[]);

        useEffect(()=>{  //recieve previous state(prev) as argument and copy that along with recievedMessage is message State
          //if recivedMessage is true then execute the fun;
          recievedMessage && setMessages((prev)=>[...prev,recievedMessage]);
        },[recievedMessage]); //execute whenever a msg is recieved
        
        useEffect(()=> {
          //scroll into view for animation of messages
          scrollRef.current?.scrollIntoView({behaviour:"smooth"});
        },[messages]);

    return (
    <>
    { 
       currentChat && 
    <Container>
      <div className="chat-header"> 
          <div className="user-details">
             <div className="avatar">
              <img
                src={`data:image/svg+xml;base64,${currentChat.avatarImage}`}
                alt="avatar" 
              />
             </div>
             <div className="username">
                 <h3>{currentChat.username}</h3>
             </div>
          </div>
          <Logout/>
      </div>
      <div className="chat-messages">
        {
          messages.map((message)=>{
                return(
                  <div ref={scrollRef}>
                    {/* if message.fromSelf is true then sended class will be applied else add recieved class on message div */}
                    <div className={`message ${message.fromSelf ? "sended":"recieved"}`}>
                      <div className="content">
                        <p>
                          {message.message}
                        </p>
                      </div>
                    </div>
                  </div>
                )
          })
        }
      </div>
      {/* Sending handleSendMsg fun as a prop */}
      <ChatInput handleSendMsg={handleSendMsg}/>
    </Container>
}
    </>
  )
}

const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 80% 10%;
  gap: 0.1rem;
  overflow: hidden;

  @media screen and (min-width: 720px) and (max-width: 1080px) {
    grid-template-rows: 15% 70% 15%;
  }

  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 2rem;

    .user-details {
      display: flex;
      align-items: center;
      gap: 1rem;

      .avatar {
        img {
          height: 3rem;
        }
      }

      .username {
        h3 {
          color: white;
        }
      }
    }
  }

  .chat-messages {
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow: auto;

    &::-webkit-scrollbar {
      width: 0.2rem;

      &-thumb {
        background-color: #1e1d233e;
        width: 0.1rem;
        border-radius: 1rem;
      }
    }

    .message {
      display: flex;
      align-items: center;

      .content {
        max-width: 40%;
        overflow-wrap: break-word;
        padding: 1rem;
        font-size: 1.1rem;
        border-radius: 1rem;
        color: #333333;

        @media screen and (min-width: 720px) and (max-width: 1080px) {
          max-width: 70%;
        }
      }
    }

    .sended {
      justify-content: flex-end;

      .content {
        background-color: #e6e6e6;
      }
    }

    .recieved {
      justify-content: flex-start;

      .content {
        background-color: #f0f0f0;
      }
    }
  }
`;