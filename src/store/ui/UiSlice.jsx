import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui-related-slice",
  initialState: {
    isSidebarOpen: false,
    isHovered: false,
    isPinned: false,
    colorToggle: "1",
    selectedVideoURL: null,
    selectedSubjectDetailId: null,
    markAsComplete: false
  },
  reducers: {
    onSideBarOpen: (state) => {
      state.isSidebarOpen = true;
    },
    setColorToggle: (state, action) => {
      state.colorToggle = action.payload;
    },
    setIsHovered: (state,action) => {
      state.isHovered = action.payload;
    },
    setIsPinned: (state,action) => {
      state.isPinned = action.payload;
    },
    setSelectedVideoURL: (state, action) => {
      state.selectedVideoURL = action.payload;
    },
     setSelectedSubjectDetailId: (state, action) => {
      state.selectedSubjectDetailId = action.payload;
    },
     setMarkAsComplete: (state, action) => {
      state.markAsComplete = action.payload;
    },
  },
});
export const UiSliceActions = uiSlice.actions;
export default uiSlice.reducer;
