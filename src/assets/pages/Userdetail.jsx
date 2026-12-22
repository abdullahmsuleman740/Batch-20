import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Userdetail = () => {
    const {id} = useParams();
   
    const [CurrentUserData, setCurrentUserData] = useState({})
    console.log("current user data",CurrentUserData);
    
    useEffect(() => {    

    async function getuserData() {
   try {
         let result = await axios.get(`https://dummyjson.com/users/${id}`)
        
        setCurrentUserData(result.data);
   } catch (error) {
    console.log(error);
    
   }
         console.log();
         
    }

     getuserData()
},[])
    
  return (
<>
<div>
    <div>
        <img src={CurrentUserData.image} alt="" />
    </div>
    <div>
        <h2>Name : {CurrentUserData.firstName}</h2>
        <p>email : {CurrentUserData.email}</p>
        <p>gender : {CurrentUserData.gender}</p>
        <p>age : {CurrentUserData.age}</p>
    </div>
</div>
</>  )
}

export default Userdetail