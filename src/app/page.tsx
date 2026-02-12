"use client";

import { useState, useEffect, useCallback } from "react";
import { AddTodoForm } from "@/components/AddTodoForm";
import { TodoList } from "@/components/TodoList";
import type { Todo } from "@/types/todo";
import { TODO_STORAGE_KEY } from "@/types/todo";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(TODO_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t): t is Todo =>
        t != null &&
        typeof t === "object" &&
        typeof t.id === "string" &&
        typeof t.title === "string" &&
        typeof t.completed === "boolean" &&
        typeof t.createdAt === "number"
    );
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTodos(loadTodos());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    saveTodos(todos);
  }, [todos, mounted]);

  const addTodo = useCallback((title: string) => {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: Date.now(),
      },
    ]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const sortedTodos = [...todos].sort(
    (a, b) => a.createdAt - b.createdAt
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950">
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            To-Do List
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Manage your tasks with Next.js and React
          </p>
        </header>

        <div className="flex flex-col items-center gap-8">
          <AddTodoForm onAdd={addTodo} />
          {mounted ? (
            <TodoList
              todos={sortedTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ) : (
            <p className="text-sm text-zinc-500">Loading…</p>
          )}
        </div>
      </main>
    </div>
  );
}
