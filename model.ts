export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
}

export type TaskFilter = TaskStatus | "all";

export function addTask(tasks: Task[], task: Task): Task[] {
  return [...tasks, task];
}

export function advanceTask(tasks: Task[], taskId: string): Task[] {
  return tasks.map((task: Task): Task => {
    if (task.id !== taskId) {
      return task;
    }

    if (task.status === "todo") {
      return { ...task, status: "in-progress" };
    }

    if (task.status === "in-progress") {
      return { ...task, status: "done" };
    }

    return task;
  });
}

export function deleteTask(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task: Task) => task.id !== taskId);
}

export function filterByStatus(tasks: Task[], status: TaskFilter): Task[] {
  return status === "all"
    ? [...tasks]
    : tasks.filter((task: Task) => task.status === status);
}
