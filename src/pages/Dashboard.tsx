import { useSelector } from "react-redux";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import Avatar from "../components/Avatar";
import { getStats } from "../utils";
import type  { RootState } from "../redux/store/store";
import { useEffect } from "react";

function Dashboard() {
  useEffect(() => {
  document.title = "Dashboard | Team Tasks";
}, []);
  const users = useSelector((state: RootState) => state.users.users);
  const todos = useSelector((state: RootState) => state.todos.todos);
  const { done: completed, total, percent: overallProgress } = getStats(todos);
  const pending = total - completed;
  
  const topUsers = users.map((user) => ({...user,
      ...getStats(todos.filter((t) => t.userId === user.id)),
    }))
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 5);

  return (
    <main className="wrap py-6">
      <h1 className="mb-5 text-xl font-bold">Dashboard</h1>
      <section className="mb-3.5 grid grid-cols-2 gap-3.5 md:grid-cols-4" aria-label="Team statistics">
        <StatCard label="Users" value={users.length} />
        <StatCard label="Total tasks" value={total} />
        <StatCard label="Completed" value={completed} />
        <StatCard label="Pending" value={pending} />
      </section>

      <section className="grid items-start gap-3.5 md:grid-cols-[2fr_3fr]">
        <article className="card p-4">
          <h2 className="mb-9 text-sm font-semibold">Overall progress</h2>
          <strong className="mb-4 block text-4xl text-primary">{overallProgress}%</strong>
          <ProgressBar value={overallProgress} label="Overall team progress" />
          <p className="mt-4 text-xs text-muted">{completed} of {total} tasks completed</p>
        </article>
        <article className="card p-4">
          <h2 className="mb-3 text-sm font-semibold">Top 5 users</h2>
          <ol className="grid gap-3">
            {topUsers.map((user) => (
              <li key={user.id} className="flex items-center gap-2.5 text-xs">
                <Avatar user={user} size="size-7 text-[10px]" />
                <span className="w-2/5 truncate font-semibold">{user.name}</span>
                <div className="flex-1">
                  <ProgressBar value={user.percent} label={`${user.name} progress`} />
                </div>
                <strong className="w-8 text-right">{user.percent}%</strong>
              </li>
            ))}
          </ol>
        </article>
      </section>
    </main>
  );
}

export default Dashboard;
