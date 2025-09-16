import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useParams } from "react-router-dom";
import { UiSliceActions } from "../../store/ui/UiSlice";
import { useDispatch, useSelector } from "react-redux";
import Accordion from "../courses/Accordion";
import { LectureDetail } from "../../store/api/lecture-slice";



export default function Syllabus() {
  const [openIndex, setOpenIndex] = useState(0);
  const [topicId, setTopicId] = useState(null);

    const {  selectedSubjectDetailId } = useSelector((state) => state.ui);

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const { id } = useParams();

  const dispatch = useDispatch();

  const [lectureId, setLectureId] = useState(null);
  const [lectureDetail, setLectureDetail] = useState();

  const {
    data: lectureDataResponse,
    isLoading,
    isError,
  } = useSelector((state) => state.lectureData);

  useEffect(() => {

    const selectedLecture = lectureDataResponse?.find(
      (unit) => unit.subjectUnitId === lectureId
    );

    setLectureDetail(selectedLecture);
  }, [lectureId, lectureDataResponse]);

    useEffect(() => {
      if (!lectureDataResponse || !lectureId || !topicId) return;
  
      const selectedLecture = lectureDataResponse.find(
        (unit) => unit.subjectUnitId === lectureId
      );
  
      if (selectedLecture) {
        const selectedTopic = selectedLecture.topics.find(
          (topic) => topic.topicId === topicId
        );
        console.log("selectedTopic",selectedTopic);
        setTopicDetail(selectedTopic);
      }
    }, [topicId, lectureId, lectureDataResponse]);


  const toggleLecture = (id) => {
    setLectureId((prevId) => (prevId === id ? null : id));
    store.dispatch(UiSliceActions.setSelectedVideoURL(null)); // reset video
  };

  console.log('lectureDataResponse',lectureDataResponse);

  useEffect(() => {
      dispatch(LectureDetail(selectedSubjectDetailId));
    }, [selectedSubjectDetailId]);
    

  return (
    <div className="max-w-2xl  px-10 bg-white rounded-xl ">
      <h2 className="text-xl font-semibold mb-4">Syllabus</h2>
      <div className="space-y-2 border-2 border-[#E2E8F0] rounded-xl">
       
        {lectureDataResponse.map((module) => (
          <div key={`module-${module.subjectUnitId}`}>
            <Accordion
              module={module}
              isActive={lectureId === module.subjectUnitId}
              topicId={topicId}
              setTopicId={setTopicId}
              onClick={() => {
                setLectureId(module.subjectUnitId);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
