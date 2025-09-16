import React, { useEffect } from "react";
import ProgressBar from "../ProgressBar";
import ASSESS from "../../assets/academic/Assesment.png";
import GRADE from "../../assets/academic/Grade.png";
import IOP from "../../assets/academic/iop.png";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getEnrolledCourses } from "../../store/api/courseSlice";
import { getCourseDetailByOfferingId } from "../../store/api/user-slice";
import { UiSliceActions } from "../../store/ui/UiSlice";

const AcademicCourses = () => {
  console.log("academic course componet")
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { enrolled, loading, error } = useSelector((state) => state.course);
  const { user } = useSelector((state) => state.auth);
  const userDetailsId = user.userDetailsId;

  useEffect(() => {
    if (userDetailsId) {
      dispatch(getEnrolledCourses(userDetailsId));
    }
  }, [dispatch, userDetailsId]);

  const handleClick = (offeringId, subjDetailsId) => {
    dispatch(UiSliceActions.setSelectedSubjectDetailId(subjDetailsId));
    dispatch(getCourseDetailByOfferingId(offeringId));
    navigate(`/enrolled-courses/${offeringId}`)
  };

  return (
    <div className="academic-courses w-full">
      {loading ? (
        <p className="mt-4">Loading courses...</p>
      ) : error ? (
        <p className="mt-4 text-red-500">{error}</p>
      ) : !Array.isArray(enrolled) || enrolled.length === 0 ? (
        <p className="mt-4 text-gray-500">No enrolled courses yet.</p>
      ) : (
        <div className="academic-items cards  flex flex-wrap gap-2">
          {enrolled.map((course) => (
            <div
              key={course.offeringId}
              onClick={() => handleClick(course.offeringId, course.subjectDetailsId)}
              className="card  rounded-xl cursor-pointer bg-[#6750A40A] w-70 p-3"
            >
              <div className="flex flex-col h-full justify-between">
                <div className="heading">
                  <h3 className="font-semibold text-xl">{course.subjectTitle}</h3>
                  <p className="text-xs">By {course.facultyName || "TBA"}</p>
                </div>

                <div className="flex items-center mt-auto gap-5">
                  <div>
                    <ProgressBar value={40} />
                  </div>
                  <span className="">40%</span>
                </div>

                <div className="icons mt-4 flex items-center justify-between">
                  <div className="flex gap-1">
                    <img src={IOP} alt="iop" />
                    <img src={GRADE} alt="grade" />
                    <img src={ASSESS} alt="assess" />
                  </div>
                  <div>
                    <span className="text-xs">
                      {course.unitCount || 0} Hours. {course.lectures || 0} Lectures
                    </span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AcademicCourses;
