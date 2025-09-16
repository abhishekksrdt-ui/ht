import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const LectureDetail= createAsyncThunk("LectureDetail", async( subjectDetailsId ,  {rejectWithValue}) => {
    try {
        const response= await axios.get(`http://10.8.20.56:9010/subjectUnit/getSubjectUnitsBySubjectId/${subjectDetailsId}`);
        return  response.data;
        
    } catch (error) {
        return rejectWithValue(error.response);
    }

})
const LectureDetailSlice = createSlice({
    name: "lecture-detail-slice",
    initialState: {
        data: [],
        isLoading: false,
        isError: null,
    },
    extraReducers:(builder)=>{
        builder
        .addCase(LectureDetail.pending, (state)=>{
            state.isLoading=true;
        })
        .addCase(LectureDetail.fulfilled, (state, action)=>{
            state.isLoading=false;
            state.data=action.payload;
            console.log("state.data",state.data);
        })
        .addCase(LectureDetail.rejected, (state,action)=>{
            state.isError= action.error.message;
        })
    }}
)
export const UserDetailSliceActions = LectureDetailSlice.actions;
export const LectureDetailReducers= LectureDetailSlice.reducer;
