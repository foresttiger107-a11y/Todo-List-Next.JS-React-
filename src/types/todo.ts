export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

export const TODO_STORAGE_KEY = "next-todo-list";
