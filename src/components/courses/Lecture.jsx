import Accordion from "./Accordion";
import accordionData from "../../data/accordion";
import VideoPlayer from "./VideoPlayer";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../../store/store";
import { UiSliceActions } from "../../store/ui/UiSlice";
import { useEffect, useState } from "react";
import { LectureDetail } from "../../store/api/lecture-slice";
import { TopicDetail } from "../../store/api/topic-slice";
import { MdInfoOutline, MdTopic } from "react-icons/md";
import { getEnrolledCourses } from "../../store/api/courseSlice";
import { useLocation, useParams } from "react-router-dom";

const Lecture = () => {
  const [lectureId, setLectureId] = useState(null);
  const [topicId, setTopicId] = useState(null);
  const [lectureDetail, setLectureDetail] = useState();
  const [topicDetail, setTopicDetail] = useState();
  const { enrolled } = useSelector((state) => state.course);
  const { id } = useParams();
  console.log("topicId", topicId);
  console.log("topicDetail check", topicDetail);

  const dispatch = useDispatch();

  const { selectedVideoURL, selectedSubjectDetailId } = useSelector(
    (state) => state.ui
  );

  const { user } = useSelector((state) => state.auth);

  const {
    data: lectureDataResponse,
    isLoading,
    isError,
  } = useSelector((state) => state.lectureData);

  console.log("selectedSubjectDetailId", selectedSubjectDetailId);

  const { data: title } = useSelector((state) => state.userData);

  console.log("user", user);
  useEffect(() => {
    dispatch(LectureDetail(selectedSubjectDetailId));
  }, [selectedSubjectDetailId]);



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
      console.log("selectedTopic", selectedTopic);
      setTopicDetail(selectedTopic);
    }
  }, [topicId, lectureId, lectureDataResponse]);

  const { markAsComplete } = useSelector((state) => state.ui);
  
  console.log("myselectedTopic-detail", topicDetail);


  console.log("lectureDataResponse", lectureDataResponse);
  if (isLoading) {
    return <p>Loading lecture data</p>;
  }

  if (!isLoading && !isError) {
    console.log("lectureDataResponse", lectureDataResponse);
  }

  const toggleLecture = (id) => {
    setTopicId(null); 
    setLectureId((prevId) => (prevId === id ? null : id));
    store.dispatch(UiSliceActions.setSelectedVideoURL(null)); 
  };

  const handleCompletion=()=>{
    dispatch(UiSliceActions.setMarkAsComplete(true));

  }

  return (
    <div>
      <div className="flex flex-wrap ui:flex-nowrap ui:gap-y-7 bg-white text-gray-800">
        {selectedVideoURL ? (
          <div className="flex flex-col  ui:w-[75%]  w-[100%]  mr-4 rounded-2xl">
            <VideoPlayer
              videoURL={selectedVideoURL}
              onClose={() =>
                store.dispatch(UiSliceActions.setSelectedVideoURL(null))
              }
            />
          </div>
        ) : (
          <div className="flex flex-col ui:w-[75%]  w-[100%] mr-4 rounded-2xl">
            {!lectureDetail && (
              <div className="flex flex-col items-center justify-center w-full h-full bg-gray-50 rounded-2xl p-10 shadow-md">
                <MdInfoOutline className="text-gray-400" size={120} />
                <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-2">
                  No Module Selected
                </h2>
                <p className="text-gray-500 text-center max-w-md">
                  Please select a module from the list to see the details and
                  start learning.
                </p>
              </div>
            )}
            {lectureDetail && (
              <div
                // key={lectureDetail.subjectUnitId}
                // key={lectureDetail.name}
                className="bg-[#F6F6FC] p-4 h-auto rounded-2xl shadow-sm mb-4 w-[99%]"
              >
                <h2 className="text-xl font-bold mb-2">
                  Module {lectureDetail.subjectUnitId}: {lectureDetail.name}
                </h2>
                <p className="text-md text-gray-700 mb-3">
                  {lectureDetail.description}
                </p>
                <h3 className="font-bold text-lg mb-2">Classroom Outcome</h3>
                {lectureDetail?.outcomes.map((outcome) => (
                  <ul
                    key={outcome.point}
                    className="list-disc list-inside text-md text-gray-700 space-y-1"
                  >
                    <li>{outcome.point}</li>
                  </ul>
                ))}
              </div>
            )}

            {topicDetail && (
              <div className="bg-white p-4">
                <h2 className="text-xl mb-3 font-bold">{topicDetail.name}</h2>
                <h4 className="text-[#6750A4] text-xl font-bold mb-2">
                  Topic Description
                </h4>
                <p className="text-md text-gray-700">
                  {topicDetail.topicDescription}
                </p>
                <button onClick={handleCompletion} className="bg-amber-500 text-xl text-white border rounded-lg p-2 mt-2">Mark as Complete</button>
              </div>
            )}
          </div>
        )}

        <div className="ui:w-[25%]  w-[100%] mt-9 ui:mt-0 bg-white px-6 py-3 h-[550px] overflow-scroll">
          <h3 className="text-xl font-bold mb-2">{title.title}</h3>

          <div className="mb-4 flex gap-x-3 items-center">
            <div className="w-full flex bg-gray-200 h-2 rounded">
              <div className="bg-green-700 h-2 rounded w-[40%]"></div>
            </div>
            <div>40%</div>
          </div>

          {lectureDataResponse.map((module) => (
            <div key={`module-${module.subjectUnitId}`}>
              <Accordion
                module={module}
                isActive={lectureId === module.subjectUnitId}
                topicId={topicId}
                setTopicId={setTopicId}
                onClick={() => {
                  setLectureId((prevId) =>
                    prevId === module.subjectUnitId
                      ? null
                      : module.subjectUnitId
                  );
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lecture;
