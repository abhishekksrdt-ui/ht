import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import EnrollHead from "./EnrollHead";
import Description from "./Description";
import EnrollDet from "./EnrollDet";
import EnrollReview from "./EnrollReview";
import EnrollSyllabus from "./EnrollSyllabus";
import EnrollStudents from "./EnrollStudents";
import MoreCourses from "./MoreCourses";
import Syllabus from "./EnrollSyllabus";
import { Link, useParams } from "react-router-dom";
import { gettingDetails } from "../../store/api/detailsSlice";
import { InstructorDetail } from "../../store/api/instructor-slice";

const ForEnroll = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { enrolled, availableCourses } = useSelector((state) => state.course);
     

    const { detail} = useSelector((state) => state.detail);
      const course = availableCourses.find((c) => c.offeringId == parseInt(id));
      console.log("course",course)
      if (!course) {
        return <p className="mt-10 text-gray-500 ml-6">Course not found.</p>;
      }
      
      console.log("id",id)

        useEffect(() => {
          if (id) {
            dispatch(gettingDetails(id));
            dispatch(InstructorDetail(id));
          }
        }, [dispatch, id]);

  return (

    <div className="enroll-items  grid grid-cols-1 gap-4 w-full ">
       
      <EnrollHead course={detail || course} />
      <EnrollDet course={detail || course} />
      <Syllabus/>
      <EnrollReview  />
      <EnrollStudents />
      <MoreCourses currentCourseId={course.offeringId} />
    </div>

  );
};

export default ForEnroll;
