import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "shared/api/client";
import { Booking } from "./types";

type BookingsState = {
  byUser: Booking[];
  byHost: Booking[];
  status: "idle" | "loading" | "error";
  error?: string;
};
const initialState: BookingsState = { byUser: [], byHost: [], status: "idle" };

export const fetchGuestBookingsThunk = createAsyncThunk<
  Booking[],
  { id: string }
>("bookings/guest/me", async ({ id }) => {
  const response = await api.get(`/bookings/guest/${id}`);
  console.log(response.data);
  return response.data;
});

export const fetchHostBookingsThunk = createAsyncThunk<
  Booking[],
  { id: string }
>("bookings/host/me", async ({ id }) => {
  const response = await api.get(`/bookings/host/${id}`);
  return response.data;
});

export const createBookingThunk = createAsyncThunk<
  Booking,
  {
    propertyId: string;
    startDate: string;
    endDate: string;
    guestsCount: number;
  }
>("bookings/create", async (payload) => api.post("/bookings", payload));

export const changeBookingStatusThunk = createAsyncThunk<
  Booking,
  { id: string; status: "confirmed" | "cancelled" }
>("bookings/status", async ({ id, status }) =>
  api.patch(`/bookings/${id}/status`, { status })
);

const slice = createSlice({
  name: "bookings",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchGuestBookingsThunk.fulfilled, (state, action) => {
        state.byUser = action.payload;
      })
      .addCase(fetchHostBookingsThunk.fulfilled, (state, action) => {
        state.byHost = action.payload;
      })
      .addCase(createBookingThunk.fulfilled, (state, action) => {
        state.byUser.push(action.payload);
      });
  },
});
export default slice.reducer;
