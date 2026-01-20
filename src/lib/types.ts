export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  category?: string;
  priority: Priority;
  createdAt: string;
}

export interface TaskFilters {
  search: string;
  status: "all" | "completed" | "active";
  priority: Priority | "all";
  category: string | "all";
}

export const CATEGORIES = ["Personal", "Work", "Health", "Finance", "Other"] as const;
export type Category = (typeof CATEGORIES)[number] | "";
