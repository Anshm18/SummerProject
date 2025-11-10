import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import loader from "../assets/loader.gif"
import {ToastContainer,toast} from 'react-toastify';
import  "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { getAvatarRoute, setAvatarRoute} from '../utils/APIRoutes';
import { Buffer } from 'buffer';
import { IoReloadCircleOutline } from "react-icons/io5";



export default function SetAvatar() {

  const navigate = useNavigate();
  const[avatars,setAvatars] = useState([]);
  //while avatars are loading will show loader
  const[isLoading,setIsLoading] = useState(true);
  const[selectedAvatar,setSelectedAvatar] =useState(undefined);

  const toastOptions={
    postion:"bottom-right",
    autoClose:8000,
    pauseOnHover:true,
    draggable:true,
    theme:"dark",
   };

   useEffect(()=> {
    //if no data of user/not logged in navigate to login page
    if(!localStorage.getItem('chat-app-user')){
      navigate('/login');
    }
  },[])

   
   const setProfilePicture = async() => {
    if(selectedAvatar===undefined){
      toast.error("Please select an avatar",toastOptions)
    } else{ 
      //retrieving json data from local storage
      const user = await JSON.parse(localStorage.getItem("chat-app-user"));
     //axios rqst to setAvatarRoute/user and sending avatar data in request body
      const {data} = await axios.post(`${setAvatarRoute}/${user._id}`,
        {image:avatars[selectedAvatar],}
      );
      console.log(data);
      if(data.isSet){
        user.isAvatarImageSet=true;
        user.avatarImage= data.image;
        localStorage.setItem("chat-app-user",JSON.stringify(user));
        navigate('/')
      }else{
        toast.error("Error setting avatar:Please try again",toastOptions);
      }
    }
  };  

useEffect(() => {
  const fetchData = async () => {
    const data = [];
    try {
      for (let i = 0; i < 4; i++) {
        // Calling avatar API and passing any random number to generate random avatars
        const image = await axios.get(`${getAvatarRoute}/${Math.round(Math.random() * 1000)}`);
        const buffer = new Buffer(image.data); // Use Buffer.from() to create buffer
        //pushing the fetched avatar buffer to data array
        data.push(buffer.toString("base64"));
      }

      setAvatars(data);
      setIsLoading(false);  
    } catch (error) {
      console.error('Error fetching avatars:', error);
      toast.error('Failed to fetch avatars. Please try again later.', toastOptions);
      setIsLoading(false);
    }
  };

  fetchData();
}, []);

  const reloadPage =()=>{
    window.location.reload();
    
  }   

  return (
    <>
    {
      isLoading ? <Container>
        <img src={loader} alt="loader" className='loader' />
      </Container>: (
          <Container>
          <div className="title-container">
              <h1>Pick an avatar as your profile picture</h1>
          </div>
          <div className="avatars">
              {
                 avatars.map((avatar,index)=>{
                   return(
                      <div key={index} className={`avatar ${selectedAvatar===index? "selected" : ""}`}>
                        <img src={`data:image/svg+xml;base64,${avatar}`} alt="avatar"
                         onClick={()=>setSelectedAvatar(index)}/>
                      </div>
                   )
                 })
              }
          </div>
          <div>
          <IoReloadCircleOutline color='white' size='50px' onClick={reloadPage} className='reload'/>
          </div>
          <div>
            <p>Please Wait</p>
          </div>
          <button className='submit-btn' onClick={setProfilePicture}>Set as Profile Picture</button>
      </Container>
    )
    }
   
    <ToastContainer/>
    </>
  )
}

//container will be rendered as a div
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 3rem;
  background-color: #131324;
  height: 100vh;
  width: 100vw;

  .loader {
    max-inline-size: 100%;
  }

  .title-container {
    h1 {
      color: white;
    }
  }

  .avatars {
    display: flex;
    flex-wrap: wrap; /* Ensure avatars wrap to new lines on smaller screens */
    gap: 2rem;

    .avatar {
      border: 0.4rem solid transparent;
      padding: 0.4rem;
      border-radius: 5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: 0.5s ease-in-out;
      img {
        height: 6rem;
        transition: 0.5s ease-in-out;
      }
    }

    .selected {
      border: 0.4rem solid #4e0eff;
    }
  }

  .reload {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  p {
    color: white;
    font-size: 30px;
  }

  .submit-btn {
    background-color: #a79cc3;
    color: white;
    padding: 1rem 2rem;
    border: none;
    font-weight: bold;
    cursor: pointer;
    border-radius: 0.4rem;
    font-size: 1rem;
    text-transform: uppercase;
    &:hover {
      background-color: #4e0eff;
    }
  }

  @media (max-width: 768px) {
    /* Adjust styles for screens up to 768px wide (typical phone width) */
    .avatars {
      .avatar {
        img {
          height: 4rem; /* Decrease avatar image size for smaller screens */
        }
      }
    }

    p {
      font-size: 20px; /* Decrease font size for paragraphs on smaller screens */
    }

    .submit-btn {
      font-size: 0.8rem; /* Decrease font size for submit button on smaller screens */
    }
  }
`;