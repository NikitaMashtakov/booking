import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "shared/api/client";
import { User } from "./types";

type AuthState = {
  currentUser: User | null;
  status: "idle" | "loading" | "error";
  error?: string;
};
// Load user from localStorage on initialization
const loadUserFromStorage = (): User | null => {
  try {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  currentUser: loadUserFromStorage(),
  status: "idle",
};

export const loginThunk = createAsyncThunk<
  User,
  { login: string; password: string }
>("user/login", async (payload) => {
  const response = await api.post("/login", payload);
  if (response.error) {
    throw new Error(response.error);
  }
  return response.user;
});

export const fetchMeThunk = createAsyncThunk<User>("user/me", async () =>
  api.get("/users/me")
);
export const logoutThunk = createAsyncThunk<void>("user/logout", async () => {
  await api.post("/logout", {});
});

const slice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "idle";
        state.currentUser = action.payload;
        // Store user in localStorage for persistence
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "error";
        state.error = String(action.error.message || "Login failed");
      })
      .addCase(fetchMeThunk.fulfilled, (state, action) => {
        state.currentUser = action.payload;
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.currentUser = null;
        // Clear user from localStorage on logout
        localStorage.removeItem("user");
      });
  },
});
export default slice.reducer;
