import { useEffect } from "react";
import { Link } from "react-router-dom";

function NotFound() {
  useEffect(() => {
  document.title = "Page not found | Team Tasks";
}, []);
  return (
    <main className="wrap py-6">
      <section className="card flex flex-col items-center gap-2 p-10 text-center">
        <h1 className="font-bold">Page not found</h1>
        <p>The page you are looking for doesn't exist.</p>
        <Link to="/" className="text-sm text-primary">Back to dashboard</Link>
      </section>
    </main>
  );
}

export default NotFound;
