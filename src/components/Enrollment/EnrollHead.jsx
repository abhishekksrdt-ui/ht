import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { enrollDo } from "../../store/api/courseSlice";
import COURSE from "../../assets/ForEnroll/course.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import CustomModal from "../modal/customModal";
import FACEBOOK from "../../assets/ForEnroll/facebook.png";
import LINKEDIN from "../../assets/ForEnroll/linkedIn.png";
import WHATSAPP from "../../assets/ForEnroll/whatsapp.png";

const EnrollHead = ({ course }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.course);
  const { userDetailsId } = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [enrolling, setEnrolling] = useState(false);

  const handleEnrollNow = async () => {
    if (!userDetailsId) return alert("User not logged in");
    setEnrolling(true);

    try {
      await dispatch(
        enrollDo({ userDetailsId, subjectId: course.offeringId })
      ).unwrap();

      setModalOpen(true);
    } catch (error) {

    } finally {
      setEnrolling(false);
    }
  };

  return (
    <>
      <div className="bg-[#F6F6FC] w-full">

        <nav className="text-md text-[#667085]   space-x-2 mt-8 ml-10">
          <Link to="/home" className="text-lg font-semibold hover:underline">
            Home
          </Link>
          <span>&gt;</span>
          <Link
            to="/explore/all"
            className="text-lg font-semibold hover:underline"
          >
            Categories
          </Link>
          <span>&gt;</span>
          <Link className="text-lg font-semibold text-[#6750A4] hover:underline">
            {course.title}
          </Link>
        </nav>

        <div className="enroll-items-head flex flex-col gap-5 md:flex-row items-center justify-center px-5  w-full relative">
          <div className="left-text w-full md:w-[70vw] text-center md:text-left px-5">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              {course.title}
            </h3>
            <p className="break-word mt-5 px-4 md:px-0">
              {course.description || "No description available"}
            </p>

            <div className="mt-3 flex items-center gap-2 justify-center md:justify-start">
              <p>
                Created by
                <span className="text-[#806BBC] font-bold">
                  {course.facultyName || " TBA"}
                </span>
              </p>
            </div>
          </div>

          <div className="right-card mt-10 md:ml-auto md:z-1 md:right-10 w-full md:w-auto">
            <div className="right-card-items bg-white p-5 border-2 border-[#E2E8F0] rounded-xl shadow-lg">
              <img
                src={COURSE}
                alt="Course preview"
                className="w-full h-auto rounded-md"
              />

              <div className="mt-5 flex gap-3 sm:gap-5 justify-center">
                <div className="text-lg sm:text-xl font-semibold">
                  {course.unitCount || 0} Units
                </div>
              </div>
              <div className="p-2 mt-5">
                <span className="font-semibold">Share</span>
                <div className="icons flex gap-5 justify-center mt-2">
                  <span>
                    <img className="main-shadow p-2 rounded-full cursor-pointer" src={WHATSAPP} alt="Whatsapp icon" />
                  </span>
                  <span>
                    <img className="main-shadow p-2 rounded-full cursor-pointer" src={FACEBOOK} alt="Facebook icon" />
                  </span>
                  <span>
                    <img className="main-shadow p-2 rounded-full cursor-pointer" src={LINKEDIN} alt="LinkedIn icon" />
                  </span>
                </div>
              </div>

              <button
                onClick={handleEnrollNow}
                disabled={loading || enrolling}
                className={`mt-5 w-full p-2 sm:p-3 rounded-xl text-white font-semibold flex justify-center items-center gap-2 sm:gap-3 text-sm sm:text-base 
                ${enrolling || loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#704ca4] hover:bg-[#5b3c8f]"
                  } 
                transition-colors duration-300`}
              >
                {enrolling ? "Enrolling..." : "Enroll Now"}
              </button>
              <CustomModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Enrollment Successful 🎉"
              >
                <p className="text-gray-700">
                  You have successfully enrolled in <b>{course.title}</b>.
                </p>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    navigate("/home")
                  }}
                  className="mt-4 w-full bg-[#704ca4] text-white py-2 rounded-lg hover:bg-[#5b3c8f] transition"
                >
                  Close
                </button>
              </CustomModal>
            </div>
          </div>
        </div>
      </div>


    </>
  );
};

export default EnrollHead;
