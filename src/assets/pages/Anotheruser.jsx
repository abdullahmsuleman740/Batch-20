import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, Links } from 'react-router-dom'


const Anotheruser = () => {
const [users,setusers] = useState([])


useEffect(() => {    

    async function getuserData() {
   try {
         let result = await axios.get(`https://dummyjson.com/users`)
        
        setusers(result.data.users)
   } catch (error) {
    console.log(error);
    
   }
         console.log();
         
    }

     getuserData()
},[])

  return (
  <>
 <div className='bg-blue-300 flex flex-wrap gap-3 justify-around p-3'>
{users.length > 0 ? users.map((user) => <Link to={`/user/${user.id}`}><UserCard key={user.id} data={user}/></Link>) : <p className='text-center text-3xl font-bold'>No users!</p>}



 </div>
  </>
  )
}

export default Anotheruser

const UserCard = ({data}) => {
  console.log(data);
  
return(
<>
<div className='w-[300px] h-[150px] rounded-2xl p-3 bg-blue-800 text-white'>

<h2>{data.firstName}</h2>
<h2>{data.LirstName}</h2>
<p>{data.email}</p>
<p>{data.password}</p>



</div>





</>



)


}





