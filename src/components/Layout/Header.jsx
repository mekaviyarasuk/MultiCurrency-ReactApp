import React from 'react'
import './header.css'
import {
BsCart3, BsGrid1X2Fill, BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill,
BsListCheck, BsMenuButtonWideFill, BsFillGearFill,
Bs0Circle,
Bs0SquareFill
}
    from 'react-icons/bs'
import { color } from 'chart.js/helpers'
import userIcon from '../Assets/person.png'

function Header({OpenSidebar}) {
  return (
    <header >
     
        {/* Added a div to hold the logout button and align it to the right */}
       <div className='header'>
        <h1> Multi Currency Budget Application </h1>
        <a  href="/profile">  <img src={userIcon} alt="" /> profile</a> 
       </div> 
         
           {/* <div className='header-left'>
            <BsSearch  className='icon'/>
        </div>
        <div className='header-right'>
            <BsFillBellFill className='icon'/>
            <BsFillEnvelopeFill className='icon'/>
            <BsPersonCircle className='icon'/>
        </div> */}
    </header>
  )
}

export default Header
