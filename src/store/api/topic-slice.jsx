import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const TopicDetail= createAsyncThunk("TopicDetail", async( _ ,  {rejectWithValue}) => {
    try {
        const response= await axios.get('http://10.8.20.56:9010/subjectTopic/getById/');
        return  await response.data;
        
    } catch (error) {
        return rejectWithValue(error.response);
    }

})
const TopicDetailSlice = createSlice({
    name: "topic-detail-slice",
    initialState: {
        data: {},
        isLoading: false,
        isError: null,
    },
    extraReducers:(builder)=>{
        builder
        .addCase(TopicDetail.pending, (state)=>{
            state.isLoading=true;
        })
        .addCase(TopicDetail.fulfilled, (state, action)=>{
            state.isLoading=false;
            state.data=action.payload;
        })
        .addCase(TopicDetail.rejected, (state,action)=>{
            state.isError= action.error.message;
        })
    }}
)
export const TopicDetailSliceActions = TopicDetailSlice.actions;
export const TopicDetailReducers= TopicDetailSlice.reducer;
