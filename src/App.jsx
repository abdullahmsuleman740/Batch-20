import React from 'react'
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './assets/pages/Home';
import Contact from './assets/pages/Contact';
import About from './assets/pages/About';
import Job from './assets/pages/job';
import Interveiw from './assets/pages/interveiw';
import Profile from './assets/pages/profile';
import Dashboard from './Dashboard/dashboard';
import Userdetail from './assets/pages/Userdetail';
import CourseStudent from './assets/pages/CourseStudent'
import Anotheruser from './assets/pages/Anotheruser';
const App = () => {
  return (
 <BrowserRouter>
 <Routes>

{/* Simple Routing */}
<Route path="/" element={<Home/>}/>
<Route path="/About" element={<About/>}/>
<Route path="/Contact" element={<Contact/>}/>

{/* Nested Routing */}

<Route path="/dashboard" element={<Dashboard/>}>
<Route path="job" element={<Job/>}/>
<Route path="profile" element={<Profile/>}/>
<Route path="interveiw" element={<Interveiw/>}/>

</Route>

{/* Dynamic Routing */}
<Route path='/user' element={<Anotheruser/>}/>
<Route path='/user/:id' element={<Userdetail/>}/>

{/* Dynamic Nested Routing */}
<Route path='/course/:courseid/students' element={<CourseStudent/>}/>


 </Routes> 
 </BrowserRouter>
)
}

export default App