import { useState ,useEffect} from "react";
import { Link, useParams } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import TaskItem from "../components/TaskItem";
import Avatar from "../components/Avatar";
import { getStats } from "../utils";
import type { RootState } from "../redux/store/store";
import { useSelector } from "react-redux";

function UserDetails() {
  const { id } = useParams();
  const users = useSelector((state: RootState) => state.users.users);
  const todos = useSelector((state: RootState) => state.todos.todos);
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");

  const user = users.find((item) => item.id === Number(id));
  const userTasks = todos.filter((todo) => todo.userId === Number(id));
  useEffect(() => {
  document.title = `${user?.name ?? "User not found"} | Team Tasks`;
}, [user]);
  if (!user) {
    return (
      <main className="wrap py-6">
        <section className="card flex flex-col items-center gap-2 p-10 text-center">
          <h1 className="font-bold">User not found</h1>
          <Link to="/users" className="text-sm text-primary">
            Back to users
          </Link>
        </section>
      </main>
    );
  }

  const { done: completed, percent: progress } = getStats(userTasks);

  const visibleTasks = userTasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });
  return (
    <main className="wrap py-6">
      <Link to="/users" className="mb-3 inline-block text-xs text-muted">
        ← Back to users
      </Link>
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,4fr)]">
        <aside className="card p-3.5" aria-label={`${user.name} profile`}>
          <Avatar user={user} size="size-14 text-base" />
          <h1 className="mt-3 text-sm font-semibold">{user.name}</h1>
          <ul className="text-xs leading-5 wrap-break-word text-muted">
            <li>{user.email}</li>
            <li>{user.phone}</li>
            <li>{user.website}</li>
            <li>{user.company.name}</li>
            <li>{user.address.city}</li>
          </ul>
          <div className="mt-4 mb-2 flex items-center justify-between text-xs text-muted">
            <span>
              {completed} of {userTasks.length} done
            </span>
            <strong className="text-sm text-primary">{progress}%</strong>
          </div>
          <ProgressBar
            value={progress}
            label={`${user.name} task completion`}
          />
        </aside>

        <section>
          <div
            className="card mb-3 inline-flex overflow-hidden"
            role="group"
            aria-label="Filter tasks"
          >
            {(
              [
                { value: "all", label: `All ${userTasks.length}` },
                { value: "completed", label: `Completed ${completed}` },
                {
                  value: "pending",
                  label: `Pending ${userTasks.length - completed}`,
                },
              ] as const
            ).map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
                className={`cursor-pointer px-3 py-2 text-sm focus-visible:-outline-offset-2! ${filter === item.value ? "bg-[#dcede8] font-semibold text-primary" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {visibleTasks.length > 0 ? (
            <ul className="card divide-y divide-line">
              {visibleTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </ul>
          ) : (
            <div className="card flex flex-col items-center gap-2 p-10 text-center">
              <h2 className="font-bold">No tasks found</h2>
              <p className="text-sm text-muted">Try another filter</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default UserDetails;
