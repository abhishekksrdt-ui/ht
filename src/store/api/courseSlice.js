import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { enrollApi, fetchApi } from "../../api/course";


export const enrollDo = createAsyncThunk(
  "user/subjectEnroll",
  async ({ userDetailsId, subjectId }, { rejectWithValue }) => {
    try {
      const data = await enrollApi(userDetailsId, subjectId);
      if (!data.subjectId) {
        return rejectWithValue("Already Enrolled");
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Server error");
    }
  }
);

export const getEnrolledCourses = createAsyncThunk(
  "course/getEnrolledCourses",
  async ( userDetailsId , { rejectWithValue }) => {
    console.log("userDetailsId slice", userDetailsId)
    try {
      const data = await fetchApi(userDetailsId);
      return data.enrolled || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Server error");
    }
  }
);

export const getAvailableCourses = createAsyncThunk(
  "course/getAvailableCourses",
  async ({ userDetailsId }, { rejectWithValue }) => {
    try {
      const data = await fetchApi(userDetailsId);
      return data.notEnrolled || []; 
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Server error");
    }
  }
);





const initialState = {
  enrolled: [],          
  availableCourses: [], 
  loading: false,
  error: null,
};

const courseSlice = createSlice({
  name: "course",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(enrollDo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(enrollDo.fulfilled, (state, action) => {
        state.loading = false;
        state.enrolled.push(action.payload);
        state.availableCourses = state.availableCourses.filter(
          (course) => course.offeringId !== action.payload.offeringId
        );
      })
      .addCase(enrollDo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });

    builder
      .addCase(getEnrolledCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEnrolledCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.enrolled = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(getEnrolledCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });

    builder
      .addCase(getAvailableCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAvailableCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.availableCourses = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(getAvailableCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { clearError } = courseSlice.actions;
export default courseSlice.reducer;
