import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { detailApi } from "../../api/detail";


export const gettingDetails = createAsyncThunk(
    "user/subjectdetail",
    async(offeringId, {rejectWithValue}) => {
        try {
            const data = await detailApi(offeringId)

            if(!data || !data.offeringId){
            return rejectWithValue("No Detail Found")
        }
        return data;
        } catch (error) {
            return rejectWithValue(error.response?.detail?.message || "Server error")
        }
    }
)


const initialState = {
    detail:null,
    loading: false,
    error:null,
}

const detailSlice = createSlice({
    name:"detail",
    initialState,
    reducers:{
        deleteDetail: (state) => {
            state.detail = null;
        }
    },

    extraReducers : (builder) => {
        builder
        .addCase(gettingDetails.pending, (state) =>{
            state.loading= true;
            state.error= false;
        })

        .addCase(gettingDetails.fulfilled, (state, actions) => {
            state.detail = actions.payload;
            state.loading=false
        })

        .addCase(gettingDetails.rejected, (state, action) => {
            state.loading = false;
            state.error= action.payload
        })
    }
});


export const {deleteDetail} = detailSlice.actions;
export default detailSlice.reducer;