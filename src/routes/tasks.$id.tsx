import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { useTasks } from "../lib/hooks/useTasks";
import { ArrowLeft, Edit2, Trash2, CheckCircle, Circle } from "lucide-react";
import { useState } from "react";
import type { Priority } from "../lib/types";

export const Route = createFileRoute("/tasks/$id")({
  component: TaskDetail,
});

function TaskDetail() {
  const { id } = useParams({ from: "/tasks/$id" });
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask, toggleComplete } = useTasks();

  const task = tasks.find((t) => t.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    dueDate: task?.dueDate || "",
    category: task?.category || "",
    priority: task?.priority || "medium",
  });

  if (!task) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400 fade-in">
        <Circle size={48} className="mx-auto mb-3 opacity-30" />
        <p className="text-lg">Task not found</p>
        <button type="button" onClick={() => navigate({ to: "/" })} className="mt-4 text-blue-600 hover:text-blue-700">
          Back
        </button>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    updateTask(task.id, {
      title: formData.title.trim(),
      description: formData.description.trim() || undefined,
      dueDate: formData.dueDate || undefined,
      category: formData.category || undefined,
      priority: formData.priority,
    });

    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm("Delete this task?")) {
      deleteTask(task.id);
      navigate({ to: "/" });
    }
  };

  if (isEditing) {
    return (
      <div className="max-w-xl fade-in">
        <button
          type="button"
          onClick={() => setIsEditing(false)}
          className="mb-4 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft size={18} />
          Cancel
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Edit Task</h2>

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Title *
              </label>
              <input
                id="title"
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white select-text"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
              >
                Description
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white resize-none select-text"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Fecha
                </label>
                <input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="priority" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Prioridad
                </label>
                <select
                  id="priority"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
                  className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Category
              </label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
              >
                <option value="">No category</option>
                {["Personal", "Work", "Health", "Finance", "Other"].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition-colors"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2.5 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl fade-in">
      <button
        type="button"
        onClick={() => navigate({ to: "/" })}
        className="mb-4 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-start justify-between mb-4">
          <button
            type="button"
            onClick={() => toggleComplete(task.id)}
            className={task.completed ? "text-green-500" : "text-gray-300 hover:text-green-500"}
          >
            {task.completed ? <CheckCircle size={28} /> : <Circle size={28} />}
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-400 hover:text-blue-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Edit2 size={18} />
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <h1
          className={`text-2xl font-bold mb-4 select-text ${task.completed ? "line-through text-gray-400" : "text-gray-900 dark:text-white"}`}
        >
          {task.title}
        </h1>

        {task.description && (
          <p className={`text-gray-600 dark:text-gray-300 mb-4 select-text ${task.completed ? "opacity-60" : ""}`}>
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {task.priority === "high" && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
              High
            </span>
          )}
          {task.priority === "medium" && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
              Medium
            </span>
          )}
          {task.priority === "low" && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Low
            </span>
          )}
          {task.category && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              {task.category}
            </span>
          )}
          {task.completed && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Completed
            </span>
          )}
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p>
            Created:{" "}
            {new Date(task.createdAt).toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" })}
          </p>
          {task.dueDate && (
            <p>
              Due:{" "}
              {new Date(task.dueDate).toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" })}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
