import type { Todo } from "./types";

export const getStats = (tasks: Todo[]) => {
  const done = tasks.filter((t) => t.completed).length;

  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  
  return { done, total: tasks.length, percent };
};
