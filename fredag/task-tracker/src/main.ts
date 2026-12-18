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

let editingTaskId: string | null = null;


// ========================================
// Application logic
// ========================================

function validateTask(
    title: string,
    estimatedMinutes: number
): string | null {
    if (title.trim() === "") {
        return "Task title cannot be empty.";
    }

    if (
        !Number.isFinite(estimatedMinutes) ||
        estimatedMinutes <= 0 || !Number.isInteger(estimatedMinutes)
    ) {
        return "Estimated time must be a positive whole number."
    }

    return null;
}


function addTask(
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): Task | undefined {
    const validationError = validateTask(title, estimatedMinutes);

    if (validationError !== null) {
        console.log(validationError);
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


function getTasks(): Task[] {
    return tasks;
}


function getTaskById(id: string): Task | undefined {
    return tasks.find((task) => task.id === id);
}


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

    const validationError = validateTask(title, estimatedMinutes);

    if (validationError !== null) {
        console.log(validationError);
        return;
    }

    task.title = title.trim();
    task.description = description?.trim() || undefined;
    task.priority = priority;
    task.estimatedMinutes = estimatedMinutes;

    console.log(`Task updated: ${task.title}`);
}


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

    console.log(
        `Task status updated: ${task.title} (${status})`
    );
}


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


function searchTasks(query: string): Task[] {
    const searchQuery = query.trim().toLowerCase();

    return tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery)
    );
}


function getTasksByStatus(
    status: TaskStatus
): Task[] {
    return tasks.filter(
        (task) => task.status === status
    );
}


function getCompletedTasks(): Task[] {
    return getTasksByStatus("completed");
}


function getPendingTasks(): Task[] {
    return tasks.filter(
        (task) => task.status !== "completed"
    );
}


function getSortedTasks(
    taskList: Task[] = tasks
): Task[] {
    return taskList.toSorted((a, b) =>
        a.title.localeCompare(b.title)
    );
}


// Extra: Sort tasks by priority

function getTasksSortedByPriority(
    taskList: Task[] = tasks
): Task[] {
    const priorityOrder: Priority[] = [
        "high",
        "medium",
        "low"
    ];

    return taskList.toSorted((a, b) => {
        return (
            priorityOrder.indexOf(a.priority) -
            priorityOrder.indexOf(b.priority)
        );
    });
}


function getTaskCount(
    taskList: Task[] = tasks
): number {
    return taskList.length;
}


function getPriorityLabel(
    priority: Priority
): string {
    switch (priority) {
        case "low":
            return "Low";

        case "medium":
            return "Medium";

        case "high":
            return "High";
    }
}


function getStatusLabel(
    status: TaskStatus
): string {
    switch (status) {
        case "todo":
            return "To do";

        case "in-progress":
            return "In progress";

        case "completed":
            return "Completed";
    }
}


function getBackup(): Task[] {
    return structuredClone(tasks);
}


// Get tasks matching the current search and filters

function getVisibleTasks(): Task[] {
    const searchInput =
        document.querySelector<HTMLInputElement>(
            "#task-search"
        );

    const statusFilter =
        document.querySelector<HTMLSelectElement>(
            "#status-filter"
        );

    const priorityFilter =
        document.querySelector<HTMLSelectElement>(
            "#priority-filter"
        );

    const sortOrder =
        document.querySelector<HTMLSelectElement>(
            "#sort-order"
        );

    const query = searchInput?.value ?? "";
    const status = statusFilter?.value ?? "all";
    const priority = priorityFilter?.value ?? "all";
    const sort = sortOrder?.value ?? "default";

    // Search

    let visibleTasks = searchTasks(query);

    // Filter by status

    if (status !== "all") {
        visibleTasks = visibleTasks.filter(
            (task) => task.status === status
        );
    }

    // Filter by priority

    if (priority !== "all") {
        visibleTasks = visibleTasks.filter(
            (task) => task.priority === priority
        );
    }

    // Extra: Sort tasks

    switch (sort) {
        case "title":
            visibleTasks = getSortedTasks(visibleTasks);
            break;

        case "priority":
            visibleTasks =
                getTasksSortedByPriority(visibleTasks);
            break;
    }

    return visibleTasks;
}


// ========================================
// Rendering
// ========================================

function showFormError(message: string): void {
    const errorElement = document.querySelector("#form-error");

    if (errorElement) {
        errorElement.textContent = message;
    }
}


function openTaskForm(task?: Task): void {
    const form =
        document.querySelector<HTMLFormElement>(
            "#task-form"
        );

    const formSection =
        document.querySelector<HTMLElement>(
            "#task-form-section"
        );

    const formHeading =
        document.querySelector("#form-heading");

    const titleInput =
        document.querySelector<HTMLInputElement>(
            "#task-title"
        );

    const descriptionInput =
        document.querySelector<HTMLTextAreaElement>(
            "#task-description"
        );

    const priorityInput =
        document.querySelector<HTMLSelectElement>(
            "#task-priority"
        );

    const estimatedMinutesInput =
        document.querySelector<HTMLInputElement>(
            "#task-estimated-minutes"
        );

    if (
        !form ||
        !formSection ||
        !formHeading ||
        !titleInput ||
        !descriptionInput ||
        !priorityInput ||
        !estimatedMinutesInput
    ) {
        return;
    }

    form.reset();
    showFormError("");

    if (task) {
        editingTaskId = task.id;

        formHeading.textContent = "Edit task";

        titleInput.value = task.title;
        descriptionInput.value = task.description ?? "";
        priorityInput.value = task.priority;
        estimatedMinutesInput.valueAsNumber =
            task.estimatedMinutes;
    } else {
        editingTaskId = null;

        formHeading.textContent = "New task";
    }

    formSection.hidden = false;
}



function closeTaskForm(): void {
    const form = document.querySelector<HTMLFormElement>("#task-form");
    const formSection = document.querySelector<HTMLElement>("#task-form-section");

    if (form && formSection) {
        form.reset();
        showFormError("");
        formSection.hidden = true;
        editingTaskId = null;
    }
}


function setElementText(
    selector: string,
    text: string
): void {
    const element = document.querySelector(selector);

    if (element) {
        element.textContent = text;
    }
}


function createTaskCard(task: Task): HTMLLIElement {
    // Create task card

    const taskCard = document.createElement("li");

    taskCard.classList.add("task-card");
    taskCard.dataset.taskId = task.id;


    // Create task header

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


    // Create task metadata

    const meta = document.createElement("div");
    meta.classList.add("task-meta");


    // Priority badge

    const priority = document.createElement("span");

    priority.classList.add(
        "badge",
        `priority-${task.priority}`
    );

    priority.textContent =
        `${getPriorityLabel(task.priority)} priority`;


    // Status badge

    const status = document.createElement("span");

    status.classList.add(
        "badge",
        `status-${task.status}`
    );

    status.textContent = getStatusLabel(task.status);

    meta.append(priority, status);
    taskCard.append(meta);


    // Calculate remaining and exceeded time

    let remainingMinutes =
        task.estimatedMinutes - task.spentMinutes;

    let exceededMinutes = 0;

    if (remainingMinutes < 0) {
        exceededMinutes = -remainingMinutes;
        remainingMinutes = 0;
    }


    // Create time information

    const timeContainer = document.createElement("div");
    timeContainer.classList.add("task-time");

    const estimatedTime = document.createElement("span");

    estimatedTime.textContent =
        `Estimated: ${task.estimatedMinutes} min`;

    const spentTime = document.createElement("span");

    spentTime.textContent =
        `Spent: ${task.spentMinutes} min`;

    const remainingTime = document.createElement("span");

    remainingTime.textContent =
        `Remaining: ${remainingMinutes} min`;

    timeContainer.append(
        estimatedTime,
        spentTime,
        remainingTime
    );


    // Display exceeded time if necessary

    if (exceededMinutes > 0) {
        const exceededTime =
            document.createElement("span");

        exceededTime.classList.add("time-exceeded");

        exceededTime.textContent =
            `Exceeded: ${exceededMinutes} min`;

        timeContainer.append(exceededTime);
    }

    taskCard.append(timeContainer);


    // Create date information

    const createdDate = document.createElement("p");
    createdDate.classList.add("task-date");

    const formattedDate = new Date(
        task.createdAt
    ).toLocaleDateString("sv-SE");

    createdDate.textContent = `Created: ${formattedDate}`;

    taskCard.append(createdDate);


    // Create actions container

    const actions = document.createElement("div");
    actions.classList.add("task-actions");


    // Create status select

    const statusSelect = document.createElement("select");

    statusSelect.setAttribute(
        "aria-label",
        `Change status for ${task.title}`
    );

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


    // Handle status changes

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
    });


    // Extra: Create add time button

    const addTimeButton = document.createElement("button");

    addTimeButton.type = "button";
    addTimeButton.textContent = "+15 min";
    addTimeButton.classList.add("button");

    addTimeButton.setAttribute(
        "aria-label",
        `Add 15 minutes to ${task.title}`
    );

    addTimeButton.addEventListener("click", () => {
        addSpentTime(task.id, 15);

        renderApp();
    });

    // Create Edit button
    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.classList.add("button");

    editButton.setAttribute(
        "aria-label",
        `Edit ${task.title}`
    );

    editButton.addEventListener("click", () => {
        openTaskForm(task);
    })


    // Create delete button

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.classList.add(
        "button",
        "button-danger"
    );

    deleteButton.setAttribute(
        "aria-label",
        `Delete ${task.title}`
    );


    // Handle task deletion

    deleteButton.addEventListener("click", () => {
        // Extra: Confirm deletion

        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmed) {
            return;
        }

        removeTask(task.id);

        renderApp();
    });


    // Append actions

    actions.append(
        statusSelect,
        addTimeButton,
        editButton,
        deleteButton
    );

    taskCard.append(actions);

    return taskCard;
}


function renderTasks(
    taskList: Task[] = tasks
): void {
    const taskListElement =
        document.querySelector("#task-list");

    const emptyState =
        document.querySelector<HTMLElement>(
            "#empty-state"
        );

    if (!taskListElement || !emptyState) {
        return;
    }


    // Clear existing task cards

    taskListElement.replaceChildren();


    // Update visible task count

    const taskCount = getTaskCount(taskList);

    const taskCountText =
        taskCount === 1
            ? "1 task"
            : `${taskCount} tasks`;

    setElementText("#task-count", taskCountText);


    // Handle empty state

    emptyState.hidden = taskCount !== 0;

    // Extra: Display different empty state messages

    if (taskCount === 0) {
        if (getTaskCount() === 0) {
            emptyState.textContent =
                "No tasks available.";
        } else {
            emptyState.textContent =
                "No tasks match your search or filters.";
        }
    }


    // Render task cards

    taskList.forEach((task) => {
        const taskCard = createTaskCard(task);

        taskListElement.append(taskCard);
    });
}


function renderStatistics(): void {
    // Calculate statistics

    const totalTasks = getTaskCount();

    const todoTasks =
        getTasksByStatus("todo").length;

    const inProgressTasks =
        getTasksByStatus("in-progress").length;

    const completedTasks =
        getCompletedTasks().length;


    // Calculate completion rate

    const completionRate =
        totalTasks > 0
            ? Math.round(
                (completedTasks / totalTasks) * 100
            )
            : 0;


    // Update statistics

    setElementText(
        "#total-tasks",
        String(totalTasks)
    );

    setElementText(
        "#todo-tasks",
        String(todoTasks)
    );

    setElementText(
        "#in-progress-tasks",
        String(inProgressTasks)
    );

    setElementText(
        "#completed-tasks",
        String(completedTasks)
    );

    setElementText(
        "#completion-rate",
        `${completionRate}%`
    ); 


    // Update progress bar

    const progress =
        document.querySelector<HTMLProgressElement>(
            "#completion-progress"
        );

    if (progress) {
        progress.value = completionRate;
        progress.textContent = `${completionRate}%`;
    }
}


function renderApp(): void {
    renderTasks(getVisibleTasks());
    renderStatistics();
}


// ========================================
// Event handling
// ========================================

function initilizeFormEvents(): void {
    const newTaskButton = document.querySelector<HTMLButtonElement>("#new-task-button");

    const formSection = document.querySelector<HTMLElement>("#task-form-section");
    const form = document.querySelector<HTMLFormElement>("#task-form");
    const titleInput = document.querySelector<HTMLInputElement>("#task-title");
    const descriptionInput = document.querySelector<HTMLTextAreaElement>("#task-description");
    const priorityInput = document.querySelector<HTMLSelectElement>("#task-priority");
    const estimatedMinutesInput = document.querySelector<HTMLInputElement>("#task-estimated-minutes");
    const cancelTaskButton = document.querySelector<HTMLButtonElement>("#cancel-task-button");

    if (newTaskButton && formSection) {
        newTaskButton.disabled = false;

        newTaskButton.addEventListener("click", () => {
            openTaskForm();
        })
    }

    if (cancelTaskButton) {
        cancelTaskButton.addEventListener("click", closeTaskForm);
    }

    if (form && titleInput && descriptionInput && priorityInput && estimatedMinutesInput) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            // Clear previous error message
            showFormError("");
            
            // Read form values
            const title = titleInput.value.trim();
            const description = descriptionInput.value.trim();
            const priority = priorityInput.value;
            const estimatedMinutes = estimatedMinutesInput.valueAsNumber;

            // Validate priority
            if (priority !== "low" && priority !== "medium" && priority !== "high") {
                showFormError("Invalid priority!");
                return;
            }

            // Validate task
            const validationError = validateTask(title, estimatedMinutes);

            if (validationError !== null) {
                showFormError(validationError);
                return;
            }

            // Temporary demonstration
            /* console.log({
                title,
                description,
                priority,
                estimatedMinutes
            }); */

            /* const task = addTask(
                title,
                priority,
                estimatedMinutes,
                description
            );

            if (!task) {
                showFormError("Could not create task!");
                return;
            } */
            
            if (editingTaskId !== null) {
                // Edit task
                const existingTask = getTaskById(editingTaskId);

                if (!existingTask) {
                    showFormError("Task not found!");
                    return;
                }

                updateTask(
                    editingTaskId,
                    title,
                    priority,
                    estimatedMinutes, 
                    description
                );
            } else {
                // Create a task
                const task = addTask(
                    title,
                    priority,
                    estimatedMinutes,
                    description
                );

                if (!task) {
                    showFormError("Could not create task!");
                    return;
                }
            }

            renderApp();
            closeTaskForm();
        })
    }
}

function initializeEvents(): void {
    const searchInput =
        document.querySelector<HTMLInputElement>(
            "#task-search"
        );

    const statusFilter =
        document.querySelector<HTMLSelectElement>(
            "#status-filter"
        );

    const priorityFilter =
        document.querySelector<HTMLSelectElement>(
            "#priority-filter"
        );

    const sortOrder =
        document.querySelector<HTMLSelectElement>(
            "#sort-order"
        );


    // Handle search

    if (searchInput) {
        searchInput.disabled = false;

        searchInput.addEventListener(
            "input",
            renderApp
        );
    }


    // Handle status filtering

    if (statusFilter) {
        statusFilter.disabled = false;

        statusFilter.addEventListener(
            "change",
            renderApp
        );
    }


    // Handle priority filtering

    if (priorityFilter) {
        priorityFilter.disabled = false;

        priorityFilter.addEventListener(
            "change",
            renderApp
        );
    }


    // Extra: Handle sorting

    if (sortOrder) {
        sortOrder.disabled = false;

        sortOrder.addEventListener(
            "change",
            renderApp
        );
    }


    // Extra: Create reset filters button

    const toolbar = document.querySelector(".toolbar");

    if (toolbar) {
        const resetButton =
            document.createElement("button");

        resetButton.type = "button";
        resetButton.id = "reset-filters";
        resetButton.textContent = "Reset filters";
        resetButton.classList.add("button");


        // Handle reset filters

        resetButton.addEventListener("click", () => {
            if (searchInput) {
                searchInput.value = "";
            }

            if (statusFilter) {
                statusFilter.value = "all";
            }

            if (priorityFilter) {
                priorityFilter.value = "all";
            }

            if (sortOrder) {
                sortOrder.value = "default";
            }

            renderApp();
        });

        toolbar.append(resetButton);
    }

    initilizeFormEvents();
}


// ========================================
// Application
// ========================================

// Create initial tasks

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

const thirdTask = addTask(
    "Learn Git",
    "low",
    30
);

const fourthTask = addTask(
    "Update portfolio",
    "medium",
    120,
    "Add recent projects to portfolio"
);


// Update initial tasks

if (firstTask) {
    updateTaskStatus(firstTask.id, "completed");
    addSpentTime(firstTask.id, 70);
}

if (secondTask) {
    updateTaskStatus(secondTask.id, "in-progress");
    addSpentTime(secondTask.id, 20);
}

if (thirdTask) {
    addSpentTime(thirdTask.id, 15);
}

if (fourthTask) {
    updateTaskStatus(fourthTask.id, "completed");
}


// Initialize application

initializeEvents();
renderApp();



/*
<form>      HTMLFormElement
<input>     HTMLInputElement
<textarea>  HTMLTextAreaElement
<select>    HTMLSelectElement
<button>    HTMLButtonElement
*/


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