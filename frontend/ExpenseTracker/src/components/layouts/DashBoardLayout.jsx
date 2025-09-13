import React, { useContext } from 'react'
import Navbar from './Navbar'
import SideMenuBar from './SideMenuBar'
import { UserContext } from '../../context/UserContext'

const DashBoardLayout = ({children, activeMenu}) => {
  const { user } = useContext(UserContext);
  // console.log(user);
  return (
    <div className=''>
        <Navbar activeMenu={activeMenu} />
        { user && (
          <div className='flex'>
              <div className='max-[1080px]:hidden'>
                <SideMenuBar activeMenu={activeMenu}/>
              </div>
              <div className='grow mx-5'>
                {children}
              </div>
          </div>
        )}
    </div>
  )
}

export default DashBoardLayout
