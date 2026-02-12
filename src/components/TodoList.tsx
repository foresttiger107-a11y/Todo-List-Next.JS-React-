"use client";

import type { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  const completed = todos.filter((t) => t.completed).length;
  const total = todos.length;

  if (todos.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50/50 py-12 text-center text-zinc-500 dark:border-zinc-600 dark:bg-zinc-800/50 dark:text-zinc-400">
        No tasks yet. Add one above.
      </p>
    );
  }

  return (
    <div className="w-full max-w-xl space-y-3">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {completed} of {total} completed
      </p>
      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
