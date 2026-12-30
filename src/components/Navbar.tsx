import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? "font-semibold text-primary" : "text-muted");

function Navbar() {
  const { pathname } = useLocation();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  return (
    <header className="border-b border-line bg-white">
      <nav className="wrap flex min-h-14 flex-wrap items-center justify-between text-sm" aria-label="Main navigation">
        <Link to="/" className="font-bold text-lg" onClick={() => setOpenAt(null)}>Team Tasks</Link>
        <button type="button" className="flex size-10 cursor-pointer flex-col items-center justify-center gap-1.25 sm:hidden"
          aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpenAt(open ? null : pathname)}>
          <span className={`h-0.5 w-6 bg-ink transition ${open ? "translate-y-1.75 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition ${open ? "-translate-y-1.75 -rotate-45" : ""}`} />
        </button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 py-3 sm:flex sm:w-auto sm:flex-row sm:gap-5.5 sm:py-0`} onClick={() => setOpenAt(null)}>
          <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
          <NavLink to="/users" className={linkClass}>Users</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
