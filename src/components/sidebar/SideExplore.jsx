import React from 'react'

import { Link, Outlet, useLocation } from 'react-router-dom'

const SideExplore = () => {
   const location = useLocation();

  const showBreadcrumb = location.pathname === "/explore/all";
  return (
    <div className='mt-15 p-5'>

       {showBreadcrumb  && (
        <nav className="text-lg text-gray-500 mt-8 ml-10  ">
          <ul className="flex items-center space-x-2">
            <li>
              <Link to="/home" className="font-semibold hover:underline ">Home</Link>
            </li>
            <li>/</li>
            <li className=" text-[#6750A4] hover:underline font-semibold">Skill-Based Learning</li>
          </ul>
        </nav>
      )}
    <main>
      <Outlet/>
    </main>
    </div>
  )
}

export default SideExplore