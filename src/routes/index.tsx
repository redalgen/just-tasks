import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useTasks } from "../lib/hooks/useTasks";
import { Search, Filter, CheckCircle, Circle, Calendar, Trash2, Edit2 } from "lucide-react";
import type { TaskFilters, Priority, Category } from "../lib/types";

export const Route = createFileRoute("/")({
  component: TaskList,
});

function TaskList() {
  const { tasks, filteredTasks, toggleComplete, deleteTask, filters, setFilters } = useTasks();
  const [showFilters, setShowFilters] = useState(false);

  const updateFilter = <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const getPriorityBadge = (priority: Priority) => {
    const colors = {
      high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    };
    const labels = { high: "High", medium: "Medium", low: "Low" };
    return <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[priority]}`}>{labels[priority]}</span>;
  };

  const getCategoryBadge = (category: string) => (
    <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
      {category}
    </span>
  );

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    active: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Tasks</h2>
          <div className="flex gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
            <span>
              Total: <strong className="text-gray-700 dark:text-gray-200">{stats.total}</strong>
            </span>
            <span>
              Done: <strong className="text-green-600 dark:text-green-400">{stats.completed}</strong>
            </span>
            <span>
              Pending: <strong className="text-blue-600 dark:text-blue-400">{stats.active}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search..."
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
            showFilters
              ? "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400"
              : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          }`}
        >
          <Filter size={18} />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 grid grid-cols-1 sm:grid-cols-3 gap-4 slide-in">
          <div>
            <label
              htmlFor="status-filter"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
            >
              Estado
            </label>
            <select
              id="status-filter"
              value={filters.status}
              onChange={(e) => updateFilter("status", e.target.value as TaskFilters["status"])}
              className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="priority-filter"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
            >
              Priority
            </label>
            <select
              id="priority-filter"
              value={filters.priority}
              onChange={(e) => updateFilter("priority", e.target.value as Priority | "all")}
              className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
            >
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="category-filter"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
            >
              Category
            </label>
            <select
              id="category-filter"
              value={filters.category}
              onChange={(e) => updateFilter("category", e.target.value as Category | "all")}
              className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
            >
              <option value="all">All</option>
              {["Personal", "Work", "Health", "Finance", "Other"].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors ${
              task.completed ? "opacity-60" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => toggleComplete(task.id)}
                className={`mt-0.5 flex-shrink-0 ${
                  task.completed ? "text-green-500" : "text-gray-300 hover:text-green-500"
                }`}
              >
                {task.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`font-medium select-text ${task.completed ? "line-through text-gray-400" : "text-gray-900 dark:text-white"}`}
                  >
                    {task.title}
                  </h3>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link to="/tasks/$id" params={{ id: task.id }}>
                      <button type="button" className="p-1.5 text-gray-400 hover:text-blue-500 rounded">
                        <Edit2 size={16} />
                      </button>
                    </Link>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                {task.description && (
                  <p
                    className={`mt-1 text-sm select-text ${task.completed ? "text-gray-400" : "text-gray-500 dark:text-gray-400"}`}
                  >
                    {task.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  {task.dueDate && (
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Calendar size={12} />
                      {new Date(task.dueDate).toLocaleDateString("en-US", { day: "2-digit", month: "short" })}
                    </span>
                  )}
                  {task.category && getCategoryBadge(task.category)}
                  {getPriorityBadge(task.priority)}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <Circle size={48} className="mx-auto mb-3 opacity-30" />
            <p className="text-lg">No tasks</p>
            <p className="text-sm mt-1">Create a new task to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}
