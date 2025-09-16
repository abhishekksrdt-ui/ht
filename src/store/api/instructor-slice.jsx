import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const InstructorDetail= createAsyncThunk("InstructorDetail", async( offeringId ,  {rejectWithValue}) => {
    try {
        const response= await axios.get(`http://10.8.20.56:9010/getFacultySummaryByOfferingId/${offeringId}`);
        return  await response.data;
        
    } catch (error) {
        return rejectWithValue(error.response);
    }

})
const InstructorDetailSlice = createSlice({
    name: "instructor-detail-slice",
    initialState: {
        data: {},
        isLoading: false,
        isError: null,
    },
    extraReducers:(builder)=>{
        builder
        .addCase(InstructorDetail.pending, (state)=>{
            state.isLoading=true;
        })
        .addCase(InstructorDetail.fulfilled, (state, action)=>{
            state.isLoading=false;
            state.data=action.payload;
            console.log("state.data",state.data);
        })
        .addCase(InstructorDetail.rejected, (state,action)=>{
            state.isError= action.error.message;
        })
    }}
)
export const InstructorDetailSliceActions = InstructorDetailSlice.actions;
export const InstructorDetailReducers= InstructorDetailSlice.reducer;
