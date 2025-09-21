import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UiState = { galleryImageUrls: string[]; galleryOpen: boolean };
const initialState: UiState = { galleryImageUrls: [], galleryOpen: false };

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openGallery(state, action: PayloadAction<string[]>) {
      state.galleryImageUrls = action.payload;
      state.galleryOpen = true;
    },
    closeGallery(state) {
      state.galleryOpen = false;
      state.galleryImageUrls = [];
    },
  },
});

export const { openGallery, closeGallery } = uiSlice.actions;
export default uiSlice.reducer;
