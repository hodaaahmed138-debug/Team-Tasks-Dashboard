import { useEffect } from "react";
import { useSelector , useDispatch} from "react-redux";
import { Route, Routes } from "react-router-dom";
import type  { RootState ,AppDispatch } from "./redux/store/store";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import NotFound from "./pages/NotFound"
import { fetchUsers } from "./redux/users/usersSlice";
import { fetchTodos } from "./redux/todos/todosSlice";

function App() {
  const dispatch =useDispatch<AppDispatch>();
  const usersStatus = useSelector((state: RootState) => state.users.status);
  const usersError = useSelector((state: RootState) => state.users.error);
  const todosStatus = useSelector((state: RootState) => state.todos.status);
  const todosError = useSelector((state: RootState) => state.todos.error);
  
  const isLoading = usersStatus === "idle" || usersStatus === "loading" ||
    todosStatus === "idle" || todosStatus === "loading";
  const hasError = usersStatus === "error" || todosStatus === "error";
  const error = usersError || todosError;

  useEffect(() => {
    if (usersStatus === "idle") dispatch(fetchUsers());
    if (todosStatus === "idle") dispatch(fetchTodos());
  }, [dispatch, usersStatus, todosStatus]);

  const handleRetry = () => {
    if (usersStatus === "error") dispatch(fetchUsers());
    if (todosStatus === "error") dispatch(fetchTodos());
  };

  return (
    <>
      <Navbar />

      {isLoading ? (
        <main className="wrap py-6">
          <section className="flex min-h-[55vh] flex-col items-center justify-center gap-3" aria-live="polite">
            <span className="size-8 animate-spin rounded-full border-3 border-line border-t-primary" role="status" aria-label="Loading" />
            <p className="text-sm text-muted">Loading...</p>
          </section>
        </main>
      ) : hasError ? (
        <main className="wrap py-6">
          <section className="card flex flex-col items-center gap-2 p-10 text-center" role="alert">
            <h1 className="font-bold">{usersStatus === "error" ? "Couldn’t load users" : "Couldn’t load tasks"}</h1>
            <p className="text-sm text-danger">{error}</p>
            <button className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white" type="button" onClick={handleRetry}>
              Try again
            </button>
          </section>
        </main>
      ) : (
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      )}
    </>
  );
}

export default App;
