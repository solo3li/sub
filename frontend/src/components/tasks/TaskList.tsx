"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/services/api";
import TaskItem from "./TaskItem";

interface Task {
  id: string;
  title: string;
  status: boolean;
  due_date: string | null;
  priority: string;
  category: string | null;
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const fetchTasks = async () => {
    try {
      const data = await apiFetch("/todos/");
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const newTask = await apiFetch("/todos/", {
        method: "POST",
        body: JSON.stringify({ title: newTaskTitle }),
      });
      setTasks([...tasks, newTask]);
      setNewTaskTitle("");
    } catch (err) {
      alert("Failed to add task");
    }
  };

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await apiFetch(`/todos/${id}/`, {
        method: "PATCH",
        body: JSON.stringify({ status: !currentStatus }),
      });
      setTasks(tasks.map(t => t.id === id ? { ...t, status: !currentStatus } : t));
    } catch (err) {
      alert("Failed to update task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/todos/${id}/`, {
        method: "DELETE",
      });
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  if (loading) return <p className="text-center p-4">Loading tasks...</p>;

  return (
    <div className="space-y-6">
      <form onSubmit={handleAddTask} className="flex space-x-2">
        <input
          type="text"
          className="flex-1 p-2 border rounded"
          placeholder="What needs to be done?"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Add
        </button>
      </form>
      <div className="space-y-2">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500 italic">No tasks yet.</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
