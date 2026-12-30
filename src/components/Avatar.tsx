import type { User } from "../types";

const getInitials = (name: string) =>

  name.replace(/^(Mr|Mrs|Ms|Dr)\.\s/, "").split(" ").slice(0, 2).map((w) => w[0]).join("");
  
const colors = ["#0f6b57", "#3956a8", "#9a4b22", "#7a3f8c", "#1f6f8b", "#8a6a14"];

export default function Avatar({ user, size = "size-10 text-xs" }: { user: User; size?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-bold text-white ${size}`}
      style={{ background: colors[(user.id - 1) % colors.length] }} aria-hidden="true">
      {getInitials(user.name)}
    </span>
  );
}
