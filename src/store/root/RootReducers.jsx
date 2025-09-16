import { InstructorDetailReducers } from "../api/instructor-slice";
import { LectureDetailReducers } from "../api/lecture-slice";
import { TopicDetailReducers } from "../api/topic-slice";
import { UserDetailReducers } from "../api/user-slice";
import uiSlice from "../ui/UiSlice";
import authReducer from "../../store/api/authSlice"
import courseReducer from "../../store/api/courseSlice"
import detailReducer from "../../store/api/detailsSlice"



export const RootReducers = {
  ui: uiSlice,
  userData: UserDetailReducers,
  lectureData: LectureDetailReducers,
  topicData: TopicDetailReducers,
  instructorData: InstructorDetailReducers,
  auth: authReducer,
  course: courseReducer,
  detail: detailReducer,
};
