import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'




const Dashboard = () => {
  return (
    <div className='main_container'>
        <Navbar/>
        <div className='main_layout'>
            <Sidebar/>
            <div className='main_screen_container'>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default Dashboard
