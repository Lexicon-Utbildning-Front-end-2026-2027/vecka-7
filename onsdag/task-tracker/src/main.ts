// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";

interface Task {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    status: TaskStatus;
    estimatedMinutes: number;
    spentMinutes: number;
    createdAt: string;
}

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================

// Validate task information
function validateTask(
    title: string,
    estimatedMinutes: number
): boolean {
    if (title.trim() === "") {
        console.log("Task title cannot be empty!");
        return false;
    }

    if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
        console.log("Estimated time must be greater than zero!");
        return false;
    }

    return true;
}

// Create a new task
function addTask(
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): Task | undefined {
    if (!validateTask(title, estimatedMinutes)) {
        return undefined;
    }

    const task: Task = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description?.trim() || undefined,
        priority,
        status: "todo",
        estimatedMinutes,
        spentMinutes: 0,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);

    console.log(`Task added: ${task.title}`);

    return task;
}

// Get all tasks
function getTasks(): Task[] {
    return tasks;
}

// Find a task by ID
function getTaskById(id: string): Task | undefined {
    return tasks.find((task) => task.id === id);
}

// Update an existing task
function updateTask(
    id: string,
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found!");
        return;
    }

    if (!validateTask(title, estimatedMinutes)) {
        return;
    }

    task.title = title.trim();
    task.description = description?.trim() || undefined;
    task.priority = priority;
    task.estimatedMinutes = estimatedMinutes;

    console.log(`Task updated: ${task.title}`);
}

// Update task status
function updateTaskStatus(
    id: string,
    status: TaskStatus
): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found!");
        return;
    }

    task.status = status;

    console.log(`Task status updated: ${task.title} (${status})`);
}

// Register spent time
function addSpentTime(
    id: string,
    minutes: number
): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found!");
        return;
    }

    if (!Number.isFinite(minutes) || minutes <= 0) {
        console.log("Spent time must be greater than zero!");
        return;
    }

    task.spentMinutes += minutes;

    console.log(
        `Added ${minutes} minutes to: ${task.title}`
    );
}

// Remove a task
function removeTask(id: string): void {
    const index = tasks.findIndex(
        (task) => task.id === id
    );

    if (index === -1) {
        console.log("Task not found!");
        return;
    }

    const removedTask = tasks[index];

    tasks.splice(index, 1);

    console.log(`Task removed: ${removedTask.title}`);
}

// Search for tasks
function searchTasks(query: string): Task[] {
    const searchQuery = query.toLowerCase();

    return tasks.filter(
        (task) => task.title.toLowerCase().includes(searchQuery)
    );
}

// Get tasks by status
function getTasksByStatus(status: TaskStatus): Task[] {
    return tasks.filter(
        (task) => task.status === status
    );
}

// Get completed tasks
function getCompletedTasks(): Task[] {
    return getTasksByStatus("completed");
}

// Get pending tasks
function getPendingTasks(): Task[] {
    return tasks.filter(
        (task) => task.status !== "completed"
    );
}

// Get tasks sorted by title
function getSortedTasks(): Task[] {
    return tasks.toSorted(
        (a, b) => a.title.localeCompare(b.title)
    );
}

// Get the number of tasks
function getTaskCount(taskList: Task[] = tasks): number {
    return taskList.length;
}

// Get a readable priority label
function getPriorityLabel(priority: Priority): string {
    switch (priority) {
        case "low":
            return "Low";

        case "medium":
            return "Medium";

        case "high":
            return "High";
    }
}

// Get a readable status label
function getStatusLabel(status: TaskStatus): string {
    switch (status) {
        case "todo":
            return "To do";

        case "in-progress":
            return "In progress";

        case "completed":
            return "Completed";
    }
}


// Create an independent backup
function getBackup(): Task[] {
    return structuredClone(tasks);
}


function createTaskCard(task: Task): HTMLLIElement {
    const taskCard = document.createElement("li");

    taskCard.classList.add("task-card");
    taskCard.dataset.taskId = task.id;

    const header = document.createElement("div");
    header.classList.add("task-header");

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.classList.add("task-description");

    description.textContent =
        task.description ?? "No description provided";

    content.append(title, description);
    header.append(content);

    taskCard.append(header);

    const meta = document.createElement("div");
    meta.classList.add("task-meta");

    const priority = document.createElement("span");

    priority.classList.add("badge", `priority-${task.priority}`);

    priority.textContent = `${getPriorityLabel(task.priority)} priority`

    const status = document.createElement("span");

    status.classList.add("badge", `status-${task.status}`);

    status.textContent = getStatusLabel(task.status);

    meta.append(priority, status);

    taskCard.append(meta);

    // Create status select
    const statusSelect = document.createElement("select");

    statusSelect.setAttribute("aria-label", `Change status for ${task.title}`);

    const statuses: TaskStatus[] = [
        "todo",
        "in-progress",
        "completed"
    ];

    statuses.forEach((status) => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = getStatusLabel(status);
        statusSelect.append(option);
    });

    statusSelect.value = task.status;

    statusSelect.addEventListener("change", () => {
        const newStatus = statusSelect.value;

        if (
            newStatus === "todo" ||
            newStatus === "in-progress" ||
            newStatus === "completed"
        ) {
            updateTaskStatus(task.id, newStatus);

            renderApp();
        }
    })


    // Create actions container
    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.classList.add("button", "button-danger");

    // Register event listener
    deleteButton.addEventListener("click", () => {
        /* console.log(task.id); */
        removeTask(task.id);

        renderApp();
    });

    // Append elements
    actions.append(statusSelect, deleteButton);
    taskCard.append(actions);

    return taskCard;

}


function getVisibleTasks(): Task[] {
    const searchInput = document.querySelector<HTMLInputElement>("#task-search");

    const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");

    const query = searchInput?.value ?? "";
    const status = statusFilter?.value ?? "all";

    let visibleTasks = searchTasks(query);

    if (status !== "all") {
        visibleTasks = visibleTasks.filter((task) => task.status === status);
    }

    return visibleTasks;
}


// ========================================
// Rendering
// ========================================


function renderTasks(taskList: Task[] = tasks): void {
    const taskListElement = document.querySelector("#task-list");

    const emptyState = document.querySelector<HTMLElement>("#empty-state");

    if (!taskListElement || !emptyState) {
        return;
    }

    taskListElement.replaceChildren();

    emptyState.hidden = taskList.length !== 0;

    taskList.forEach((task) => {
        const taskCard = createTaskCard(task);
        taskListElement.append(taskCard);
    })
}


function renderStatistics(): void {
    const totalTasks = getTaskCount();

    const completedTasks =
        getCompletedTasks().length;

    const totalElement =
        document.querySelector("#total-tasks");

    const completedElement =
        document.querySelector("#completed-tasks");

    if (totalElement) {
        totalElement.textContent = String(totalTasks);
    }

    if (completedElement) {
        completedElement.textContent =
            String(completedTasks);
    }
}


function renderApp(): void {
    renderTasks(getVisibleTasks());
    renderStatistics();
}

// ========================================
// Event handling
// ========================================

function initializeEvents(): void {
    const searchInput = document.querySelector<HTMLInputElement>("#task-search");
    const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");

    if (searchInput) {
        searchInput.disabled = false;

        searchInput.addEventListener("input", renderApp);
    }

    if (statusFilter) {
        statusFilter.disabled = false;

        statusFilter.addEventListener("change", renderApp);
    }
}


// ========================================
// Application
// ========================================





const firstTask = addTask(
    "Learn TypeScript",
    "high",
    60,
    "Practice TypeScript fundamentals"
);

const secondTask = addTask(
    "Practice modern CSS",
    "high",
    90,
    "Practice Flexbox and Grid"
);

addTask("Learn Git", "low", 30);

const fourthTask = addTask(
    "Update portfolio",
    "medium",
    120,
    "Add recent projects to portfolio"
);

if (secondTask) {
    updateTaskStatus(secondTask.id, "in-progress");
    addSpentTime(secondTask.id, 20);
}

if (fourthTask) {
    updateTaskStatus(fourthTask.id, "completed");
} 


initializeEvents();
renderApp();







/*
Event  -> State  -> Render
*/



/* 
const button = document.createElement("button");

button.textContent = "Delete";

button.addEventListener("click", () => {
    console.log("Delete button clicked");
})
 */






/* function handleNewTaskClick(event: Event): void {
    console.log(event.currentTarget);
}

const newTaskButton = document.querySelector<HTMLButtonElement>("#new-task-button");

if (newTaskButton) {
    newTaskButton.disabled = false;

    newTaskButton.addEventListener("click", handleNewTaskClick);
}



const searchInput = document.querySelector<HTMLInputElement>("#task-search");

if (searchInput) {
    searchInput.disabled = false;

    searchInput.addEventListener("change", () => {
        console.log(searchInput.value);
    })
} */



/*
Klickar på en knapp
Click -event
removeTask()
renderTasks()

*/


/*
click
input
change
submit
keydown
focus
blur
*/