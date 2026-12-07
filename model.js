export function addTask(tasks, task) {
    return [...tasks, task];
}
export function advanceTask(tasks, taskId) {
    return tasks.map((task) => {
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
export function deleteTask(tasks, taskId) {
    return tasks.filter((task) => task.id !== taskId);
}
export function filterByStatus(tasks, status) {
    return status === "all"
        ? [...tasks]
        : tasks.filter((task) => task.status === status);
}
