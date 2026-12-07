import { addTask, advanceTask, deleteTask, filterByStatus, } from "./model.js";
const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const statusSelect = document.getElementById("new-status");
const taskList = document.getElementById("task-list");
const filterButtons = document.querySelectorAll("[data-filter]");
const statusLabels = {
    todo: "To do",
    "in-progress": "In progress",
    done: "Done",
};
const validStatuses = ["todo", "in-progress", "done"];
let tasks = [];
let activeFilter = "all";
function isTaskStatus(value) {
    return validStatuses.some((status) => status === value);
}
function isTaskFilter(value) {
    return value === "all" || isTaskStatus(value);
}
function makeActionButton(label, className, onClick, disabled = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.disabled = disabled;
    button.addEventListener("click", onClick);
    return button;
}
function render() {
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
    visibleTasks.forEach((task) => {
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
        actions.append(makeActionButton("Advance", "advance-button", () => {
            if (task.status !== "done") {
                tasks = advanceTask(tasks, task.id);
                render();
            }
        }, task.status === "done"), makeActionButton("Delete", "delete-button", () => {
            tasks = deleteTask(tasks, task.id);
            render();
        }));
        main.append(title, badge);
        item.append(main, actions);
        taskList.append(item);
    });
}
taskForm.addEventListener("submit", (event) => {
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
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filterValue = button.dataset.filter;
        if (filterValue === undefined || !isTaskFilter(filterValue)) {
            return;
        }
        activeFilter = filterValue;
        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });
        render();
    });
});
render();
