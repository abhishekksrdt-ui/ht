import { createBrowserRouter } from "react-router-dom";
import Home from "../../pages/Home";
import RootLayout from "../../pages/RootLayout";
import Attendance from "../../components/sidebar/Attendance";
import Assessments from "../../components/sidebar/Assessments";
import Bookmark from "../../components/sidebar/Bookmark";
import Schedule from "../../components/sidebar/Schedule";
import Payment from "../../components/sidebar/Payment";
import Explore from "../../components/Home/Explore";
import Courses from "../../components/courses/Courses";
import SideExplore from "../../components/sidebar/SideExplore";
import SideEnroll from "../../components/sidebar/SideEnroll";
import Assignments from "../../components/sidebar/Assignments";
import Login from "../../components/Login/Login";
import ForEnroll from "../../components/Enrollment/ForEnroll";
import EnrolledCourses from "../../components/Home/EnrolledCourses";

export const router = () =>
  createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/",
      element: <RootLayout  />,
      children: [
        {
          path: "home",
          element: <Home  />,
        },
        {
          path: "attendance",
          element: <Attendance />,
        },
        {
          path: "assessments",
          element: <Assessments />,
        },
        {
          path: "assignments",
          element: <Assignments />,
        },

        {
          path: "/courses/:id",
          element: <Courses />,
        },
        {
          path: "bookmark",
          element: <Bookmark />,
        },
        {
          path: "schedule",
          element: <Schedule />,
        },
        {
          path: "payment",
          element: <Payment />,
        },
    
         {
          path: "explore",
          element: <SideExplore />,
          children: [
            {
              path: "all",
              element: <Explore />,
            },
             {
              path: ":id",
              element: <ForEnroll />
            }
          ]
        },

        {
          path: "enrolled-courses",
          element: <SideEnroll />,
          children: [
            {
              path: "all",
              element: <EnrolledCourses/>,
            },
             {
              path: ":id",
              element: <Courses />
            }
          ]
        },
       
      ],
    },
  ]);
