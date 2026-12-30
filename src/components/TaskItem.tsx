import type { Todo } from "../types";

const check = "border-primary bg-primary after:h-[9px] after:w-[5px] after:-translate-y-px after:rotate-45 after:border-r-2 after:border-b-2 after:border-white after:content-['']";

function TaskItem({ task }: { task: Todo }) {
  return (
    <li className="flex min-h-11 items-center gap-3 px-3.5 py-2.5 text-sm">
      <span className={`grid size-4.25 shrink-0 place-items-center rounded border ${task.completed ? check : "border-[#aeb9b4]"}`} aria-hidden="true" />
      <span className={`flex-1 ${task.completed ? "text-muted line-through" : ""}`}>{task.title}</span>
      <span className={`text-xs ${task.completed ? "text-primary" : "text-[#8a5a0a]"}`}>{task.completed ? "Completed" : "Pending"}</span>
    </li>
  );
}

export default TaskItem;
