import React from "react";
import EnrolledCourses from "../Home/EnrolledCourses";
import { Link, Outlet, useLocation } from "react-router-dom";

const SideEnroll = () => {
   const location = useLocation();

  const showBreadcrumb = location.pathname === "/enrolled-courses/all";

  return (
    <div className="mt-15 p-8">
       {showBreadcrumb  && (
        <nav className="text-lg text-gray-500 mt-8 ml-10  ">
          <ul className="flex items-center space-x-2">
            <li>
              <Link to="/home" className="font-semibold hover:underline ">Home</Link>
            </li>
            <li>/</li>
            <li className=" text-[#6750A4] hover:underline font-semibold">Enrolled Courses</li>
          </ul>
        </nav>
      )}
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default SideEnroll;
