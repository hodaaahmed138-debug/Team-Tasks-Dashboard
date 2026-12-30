import { Link } from "react-router-dom";
import type { Todo, User } from "../types";
import { getStats } from "../utils";
import Avatar from "./Avatar";
import ProgressBar from "./ProgressBar";

function UserCard({ user, todos }: { user: User; todos: Todo[] }) {
  const { done, total, percent } = getStats(todos.filter((t) => t.userId === user.id));

  return (
    <article>
      <Link to={`/users/${user.id}`} className="card flex h-full flex-col p-3.5 hover:border-primary">
        <div className="flex items-center gap-3">
          <Avatar user={user} />
          <div className="min-w-0">
            <h2 className="text-sm font-semibold">{user.name}</h2>
            <p className="truncate text-xs text-muted" title={user.email}>{user.email}</p>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="mb-2 flex items-center justify-between text-xs text-muted">
            <span>{done} of {total} done</span>
            <strong className="text-sm text-primary">{percent}%</strong>
          </div>
          <ProgressBar value={percent} label={`${user.name} task completion`} />
        </div>
      </Link>
    </article>
  );
}

export default UserCard;