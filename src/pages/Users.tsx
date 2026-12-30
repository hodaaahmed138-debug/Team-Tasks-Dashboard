import { useState ,useEffect } from "react";
import UserCard from "../components/UserCard";
import type  { RootState } from "../redux/store/store";
import { useSelector } from "react-redux";

function Users() {
  useEffect(() => {
  document.title = "Users | Team Tasks";
}, []);
  const users = useSelector((state: RootState) => state.users.users);
  const todos = useSelector((state: RootState) => state.todos.todos);
  const [search, setSearch] = useState("");

  const searchedUsers = users.filter((user) =>
      user.name.toLowerCase().startsWith(search.trim().toLowerCase())
    );

  return (
    <main className="wrap py-6">
      <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Users</h1>
        <input type="search" aria-label="Search users by name" placeholder="Search by name…"
          className="h-10 w-full rounded-lg border border-line bg-white px-3 text-sm outline-primary sm:w-72"
          value={search} onChange={(event) => setSearch(event.target.value)} />
      </section>

      {searchedUsers.length > 0 ? (
        <section className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3" aria-label="Team members">
          {searchedUsers.map((user) => (
            <UserCard key={user.id} user={user} todos={todos} />
          ))}
        </section>
      ) : (
        <section className="card flex flex-col items-center gap-2 p-10 text-center" aria-live="polite">
          <h2 className="font-bold">No users found</h2>
          <p className="text-sm text-muted">Try another name</p>
        </section>
      )}
    </main>
  );
}

export default Users;
