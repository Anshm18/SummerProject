import React,{useState} from 'react';
import styled from 'styled-components';
import Picker from 'emoji-picker-react';
import {IoMdSend} from 'react-icons/io' ;
import {BsEmojiSmile} from 'react-icons/bs';

export default function ChatInput({handleSendMsg}) {
    const [showEmojiPicker,setShowEmojiPicker]=useState(false);
    const [msg,setMsg] = useState("");

    const handleEmojiPickerHideShow=()=>{
         //clicked on emoji then revert the condition weather it is shown
        setShowEmojiPicker(!showEmojiPicker);
    }
                        //Recieved emoji on click of Picker event.emoji
   const handleEmojiClick =(event)=>{
      let message = msg;
      message+=event.emoji;
      setMsg(message);
   }

   //clicked on send button = we pass msg to handleSendMsg fun and set SetMsg to empty
   const sendChat = (event)=>{
    event.preventDefault();
    if(msg.length>0){
        //this fun we recieved as prop so msg will be sent from where we passed the prop
        handleSendMsg(msg);
        setMsg('');
    }
   }

  return (
    <Container>
        <div className="button-container">
            <div className="emoji">
                <BsEmojiSmile onClick={handleEmojiPickerHideShow}/>
                {  //if showEmojiPicker is true Picker will be evaluated
                    showEmojiPicker && <Picker onEmojiClick={handleEmojiClick} className='emoji-picker-react'/>
                }
            </div>
        </div>
        <form className='input-container' onSubmit={(e)=>sendChat(e)}>               
         {/* //as we start messagesing setMsg sets input value in msg and we have made input value as msg */}
            <input type="text" placeholder='type your message here' value={msg} onChange={(e)=> setMsg(e.target.value)}/>
            <button className='submit'>
                <IoMdSend/>
            </button>
        </form>

    </Container>
  )
}

const Container = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 5% 95%;
  background-color: #080420;
  padding: 0 2rem;
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    padding: 0 1rem;
    gap: 1rem;
  }
  .button-container {
    display: flex;
    align-items: center;
    color: white;
    gap: 1rem;
    .emoji {
      position: relative;
      svg {
        font-size: 1.5rem;
        color: #ffff00c8;
        cursor: pointer;
      }
      .emoji-picker-react {
        position: absolute;
        top:-465px;
        background-color: #080420;
        box-shadow: 0 5px 10px #9a86f3;
        border-color: #9a86f3;
      }
    }
  }
  .input-container {
    width: 100%;
    border-radius: 2rem;
    display: flex;
    align-items: center;
    gap: 2rem;
    background-color: #ffffff34;
    input {
      width: 90%;
      height: 60%;
      background-color: transparent;
      color: white;
      border: none;
      padding-left: 1rem;
      font-size: 1.2rem;

      &::selection {
        background-color: #9a86f3;
      }
      &:focus {
        outline: none;
      }
    }
    button {
      padding: 0.3rem 2rem;
      border-radius: 2rem;
      display: flex;
      cursor: pointer;
      justify-content: center;
      align-items: center;
      background-color: #9a86f3;
      border: none;
      @media screen and (min-width: 720px) and (max-width: 1080px) {
        padding: 0.3rem 1rem;
        svg {
          font-size: 1rem;
        }
      }
      svg {
        font-size: 2rem;
        color: white;
      }
    }
  }
`;