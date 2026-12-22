import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
  return (
    <div className='bg-blue-700 p-5 flex justify-between '>
    <div className='text-2xl font-bold justify-baseline text-black'>React Router Dom</div>
    <ul className='flex font-bold gap-10 mr-5'>
        <Link to={"/"}>
        <li>Home</li>
</Link>
<Link to={"/about"}>
        <li>About</li>
      </Link>
      <Link to={"/contact"}>
        <li>Contact</li>
    </Link>
    </ul>
    </div>
  )
}

export default navbar