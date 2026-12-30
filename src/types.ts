export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
};

export type Todo = {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
};

export type Status = "idle" | "loading"  | "error"| "success";
