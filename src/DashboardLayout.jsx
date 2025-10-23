import { useState } from 'react'
import './customcss/layout.css'
import Header from './components/Layout/Header'
import Sidebar from './components/Layout/Sidebar'
import Home from './Home'
import { Outlet } from 'react-router-dom'

function DashboardLayout() {
  const [openSidebarToggle, setOpenSidebarToggle] = useState(false)

  const OpenSidebar = () => {
    setOpenSidebarToggle(!openSidebarToggle)
  }

  return (
    <div className='full-container'>   
      <Header OpenSidebar={OpenSidebar}/>
   <div className='grid-container'>   
  
     <Sidebar openSidebarToggle={openSidebarToggle} OpenSidebar={OpenSidebar}/>  
   <main className='main-container'>
     
     <Outlet/>     
    </main>  
     </div>
     </div>
  )
}

export default DashboardLayout