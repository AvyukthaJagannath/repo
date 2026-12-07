import {
  addTask,
  advanceTask,
  deleteTask,
  filterByStatus,
} from "./model.js";
import type { Task, TaskFilter, TaskStatus } from "./model.js";

const taskForm = document.getElementById("task-form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const statusSelect = document.getElementById("new-status") as HTMLSelectElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;
const filterButtons = document.querySelectorAll<HTMLButtonElement>("[data-filter]");

const statusLabels: Record<TaskStatus, string> = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
};

const validStatuses: readonly TaskStatus[] = ["todo", "in-progress", "done"];
let tasks: Task[] = [];
let activeFilter: TaskFilter = "all";

function isTaskStatus(value: string): value is TaskStatus {
  return validStatuses.some((status: TaskStatus) => status === value);
}

function isTaskFilter(value: string): value is TaskFilter {
  return value === "all" || isTaskStatus(value);
}

function makeActionButton(
  label: string,
  className: string,
  onClick: () => void,
  disabled = false,
): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.disabled = disabled;
  button.addEventListener("click", onClick);
  return button;
}

function render(): void {
  const visibleTasks = filterByStatus(tasks, activeFilter);
  taskList.replaceChildren();

  if (visibleTasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent = tasks.length === 0
      ? "Your list is clear. Add a task when you're ready."
      : "No tasks in this view. Try another filter.";
    taskList.append(emptyItem);
    return;
  }

  visibleTasks.forEach((task: Task) => {
    const item = document.createElement("li");
    item.className = `task-card${task.status === "done" ? " is-done" : ""}`;

    const main = document.createElement("div");
    main.className = "task-main";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const badge = document.createElement("span");
    badge.className = `status-badge status-${task.status}`;
    badge.textContent = statusLabels[task.status];

    const actions = document.createElement("div");
    actions.className = "task-actions";
    actions.append(
      makeActionButton(
        "Advance",
        "advance-button",
        () => {
          if (task.status !== "done") {
            tasks = advanceTask(tasks, task.id);
            render();
          }
        },
        task.status === "done",
      ),
      makeActionButton("Delete", "delete-button", () => {
        tasks = deleteTask(tasks, task.id);
        render();
      }),
    );

    main.append(title, badge);
    item.append(main, actions);
    taskList.append(item);
  });
}

taskForm.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const statusValue = statusSelect.value;
  if (title.length === 0 || !isTaskStatus(statusValue)) {
    return;
  }

  tasks = addTask(tasks, {
    id: crypto.randomUUID(),
    title,
    status: statusValue,
  });
  titleInput.value = "";
  titleInput.focus();
  render();
});

filterButtons.forEach((button: HTMLButtonElement) => {
  button.addEventListener("click", () => {
    const filterValue = button.dataset.filter;
    if (filterValue === undefined || !isTaskFilter(filterValue)) {
      return;
    }

    activeFilter = filterValue;
    filterButtons.forEach((filterButton: HTMLButtonElement) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    render();
  });
});

render();
