import React, { useEffect, useState } from "react";
import { IoMdLock } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import Lecture from "./Lecture";
import { store } from "../../store/store";
import { UiSliceActions } from "../../store/ui/UiSlice";
import { useDispatch, useSelector } from "react-redux";
import { getCourseDetailByOfferingId } from "../../store/api/user-slice";
import { InstructorDetail } from "../../store/api/instructor-slice";
import Instructor from "../Enrollment/Instructor";

const Courses = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { data } = useSelector((state) => state.userData);
  const { id } = useParams();

  const { data: instructorResponse, isLoading } = useSelector(
    (state) => state.instructorData
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(InstructorDetail(id));
  }, []);

  if (isLoading) {
    console.log("Loading...");
  }
  if (!isLoading) {
    console.log("instructorResponse", instructorResponse);
  }

  return (
    <div className="bg-white text-gray-800 px-4 sm:px-8 font-semibold text-lg mt-2 ml-1">
      <nav className="text-md text-[#667085] mb-5 space-x-2 ml-1 flex flex-wrap">
        <Link to="/home" className="hover:underline">
          Home
        </Link>
        <span>&gt;</span>
        <Link to="/enrolled-courses/all" className="hover:underline">
          Enrolled Courses
        </Link>
        <span>&gt;</span>
        <Link className="text-[#6750A4] hover:underline">{data.title}</Link>
      </nav>
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 ml-1">{data.title}</h1>

      <div className="bg-white shadow-lg border shadow-gray-300 border-gray-200 rounded-lg px-4 sm:px-8 pt-4 pb-7">
        <div className="mb-4 border-b border-gray-200">
          <div className="flex flex-wrap justify-start space-x-4">
            {["overview", "lecture"].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  store.dispatch(UiSliceActions.setSelectedVideoURL(null));
                }}
                className={`py-2 px-4 border-b-2 font-medium text-md sm:text-lg
                ${activeTab === tab ? "text-[#6750A4]" : "text-[#BFBFBF]"}`}
              >
                {tab === "overview" ? "Overview" : "Lecture"}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "overview" && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2">Course Overview</h2>
            <p className="mb-4">{data.description}</p>

            <h3 className="font-bold text-xl sm:text-2xl mb-2">Key Learning Objective</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              {data?.objectives?.map((objective, index) => {
                return <li key={index}>{objective.point}</li>;
              })}
            </ul>
            {instructorResponse && !isLoading && (
              <Instructor instructorData={instructorResponse} />
            )}
            <p className="mt-3 text-gray-700">
              With over a decade of industry experience, Ronald brings a wealth
              of practical knowledge to the classroom. He has played a pivotal
              role in designing user-centric interfaces for renowned tech
              companies, ensuring seamless and engaging user experiences.
            </p>
          </div>
        )}

        {activeTab === "lecture" && <Lecture />}
      </div>
    </div>
  );
};

export default Courses;