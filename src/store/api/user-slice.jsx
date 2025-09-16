import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getCourseDetailByOfferingId = createAsyncThunk("UserDetail", async( offeringId ,  {rejectWithValue}) => {
    try {
        const response= await axios.get(`http://10.8.20.56:9010/subjectOffering/offerings/${offeringId}`);
        return await response.data;
        
    } catch (error) {
        return rejectWithValue(error.response);
    }

})
const UserDetailSlice = createSlice({
    name: "user-detail-slice",
    initialState: {
        data: {},
        isLoading: false,
        isError: null,
    },
    extraReducers:(builder)=>{
        builder
        .addCase(getCourseDetailByOfferingId.pending, (state)=>{
            state.isLoading=true;
        })
        .addCase(getCourseDetailByOfferingId.fulfilled, (state, action)=>{
            state.isLoading=false;
            state.data=action.payload;
        })
        .addCase(getCourseDetailByOfferingId.rejected, (state,action)=>{
            state.isError= action.error.message;
        })
    }}
)
export const UserDetailSliceActions = UserDetailSlice.actions;
export const UserDetailReducers= UserDetailSlice.reducer;
