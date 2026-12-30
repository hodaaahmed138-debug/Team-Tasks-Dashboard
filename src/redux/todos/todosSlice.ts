import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Status, Todo } from "../../types";

type TodosState = { todos: Todo[]; status: Status; error: string | null };

const initialState: TodosState = { todos: [], status: "idle", error: null };

export const fetchTodos = createAsyncThunk(
  "todos/fetch",
  async () => {
    const response = await axios.get<Todo[]>("https://jsonplaceholder.typicode.com/todos", { timeout: 10000 });
    return response.data;
  },
  {
    condition: (_, { getState }) =>
      (getState() as { todos: TodosState }).todos.status !== "loading",
  }
);

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "success";
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state) => {
        state.status = "error";
        state.error = "Couldn't load tasks. Please try again.";
      });
  },
});

export default todosSlice.reducer;