import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'

const dashboard = () => {
    return (
        <>
            {/* navbar */}
            <div className='flex bg-sky-700 justify-baseline p-5 pl-10 font-bold text-white'>
                <div className='text-3xl'>Dashboard</div>
            </div>
            <div className='bg-red-400 h-screen w-[100%] flex '>
                {/* sidebar */}
                <div className='bg-sky-700 h-screen w-[20%] flex'>
                    <ul className='flex flex-col font-bold text-white text-2xl pl-12 gap-3 p-5'>
                        <Link to={'/dashboard/job'}>
                            <li>Job</li>
                        </Link>
                        <Link to={'/dashboard/interveiw'}>
                            <li>Interview</li>
                        </Link>
                        <Link to={'/dashboard/profile'}>
                            <li>Profile</li>
                        </Link>
                    </ul>
                </div>
                {/* main area */}
                <div className='flex flex-col'>
                    <div className='flex w-[100%] flex-wrap content-start gap-7 pl-5 pt-5'>
                        {/* widgets */}
                        {/* card parent */}
                        <Cardwidget />
                        <Cardwidget />
                        <Cardwidget />
                        <Cardwidget />
                        <Cardwidget />



                    </div>

                    <div className='text-blue-900 text-2xl font-bold pl-5 uppercase pt-5'>
                        yahan par woh content show ho jis ka page hai ....
                        <Outlet />
                    </div>  
                </div>

            </div>


        </>
    )
}

export default dashboard

const Cardwidget = () => {
    return (
        <div className='w-[250px] rounded-2xl h-[100px] bg-red-600'>

        </div>
    )
}


