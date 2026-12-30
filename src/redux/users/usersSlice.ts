import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Status, User } from "../../types";

type UsersState = { users: User[]; status: Status; error: string | null };

const initialState: UsersState = { users: [], status: "idle", error: null };

export const fetchUsers = createAsyncThunk(
  "users/fetch",
  async () => {
    const response = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users", { timeout: 10000 });
    return response.data;
  },
  {
    condition: (_, { getState }) =>
      (getState() as { users: UsersState }).users.status !== "loading",
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "success";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.status = "error";
        state.error = "Couldn't load users. Please try again.";
      });
  },
});

export default usersSlice.reducer;