import React from 'react'
import './sidebar.css'
import {
BsCart3, BsGrid1X2Fill, BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill,
BsListCheck, BsMenuButtonWideFill, BsFillGearFill,
Bs0Circle,
Bs0SquareFill
}
    from 'react-icons/bs'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';
const logoutstyle = {
    color: 'white',
    fontSize: '20px',
    backgroundColor: 'Red',
    padding: '10px 10px 10px 18px'
}
function Sidebar({ openSidebarToggle, OpenSidebar }) {
    const navigate = useNavigate();
    const { logout } = useAuth();

    return (
        <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
            <div className='sidebar-title'>
                <div className='sidebar-brand'>
                    <BsCart3 className='icon_header' /> Menu
                </div>
                <span className='icon close_icon' onClick={OpenSidebar}>X</span>
            </div>

            <ul className='sidebar-list'>
                <li className='sidebar-list-item'>
                    <a href="home">
                        <BsGrid1X2Fill className='icon' /> Dashboard
                    </a>
                </li>
                <li className='sidebar-list-item' onClick={() => { navigate('income');
                    }}>
                   
                        <BsFillArchiveFill className='icon' /> Income
                   
                </li>
                <li className='sidebar-list-item' onClick={() => { navigate('expense');
                    }}>

                        <BsFillGrid3X3GapFill className='icon' /> Expenses

                </li>

              {/*  <li className='sidebar-list-item'>
                    <a href="newcomponent">
                        <BsMenuButtonWideFill className='icon' /> Reports
                    </a>
                </li>*/}
                <li className='sidebar-list-item'>
                    <div className="dropdown">
                        <button className="dropbtn"><BsListCheck className='icon' /> Master Screens</button>
                        <div className="dropdown-content">
                            <a href="countriescurrency">Country Currencies</a>
                        </div>
                    </div>
                </li>
                <li
                    className='sidebar-list-item'
                    style={logoutstyle}
                    onClick={() => {
                        // Clear auth state and persisted user, then navigate to login
                        try {
                            logout();
                        } catch (e) {
                            // ignore
                        }
                        navigate('/login');
                    }}
                >
                    <div>
                        <Bs0SquareFill className='icon' />  Logout
                    </div>
                </li>
            </ul>
        </aside>
    )
}

export default Sidebar