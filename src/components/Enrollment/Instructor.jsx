import React from 'react'
import award from "../../assets/courseDetail/award-03.png";
import hat from "../../assets/courseDetail/graduation-hat-02.png";
import play from "../../assets/courseDetail/play.png";

const Instructor = ({instructorData}) => {
    console.log("instructorData",instructorData);
  return (
    <div>
       <h3 className="font-bold text-xl sm:text-2xl mb-4">Instructor</h3>
                  <div className="mb-3">
                    <p className="font-bold text-lg sm:text-xl text-[#6750A4]">
                      {instructorData && instructorData.facultyName}
                      
                    </p>
                    <p className="text-md">UI/UX Designer</p>
                  </div>
                  <div className="flex-col flex instructorBp:flex-row items-center gap-y-2 space-x-4">
                    <div>
                      <img
                        src={instructorData && instructorData.profilePhoto}
                        alt="Instructor"
                        className="w-20 h-20 rounded-full"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-x-1 text-sm text-gray-600 mt-1">
                        {" "}
                        <img src={award} /> <span> 40,445 Reviews</span>{" "}
                      </div>
                      <div className="flex items-center gap-x-1 text-sm text-gray-600 mt-1">
                        {" "}
                        <img src={hat} />{" "}
                        <span> {instructorData && instructorData.countOfStudents}</span>{" "}
                      </div>
                      <div className="flex items-center gap-x-1 text-sm text-gray-600 mt-1">
                        {" "}
                        <img src={play} /> <span>{instructorData && instructorData.countOfCourses}</span>{" "}
                      </div>
                    </div>
                  </div>
    </div>
  )
}

export default Instructor
