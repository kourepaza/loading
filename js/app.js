const newTask = document.getElementById("newTask");

function addNewRow() {
    const tableBody = document.getElementById("table").getElementsByTagName("tbody")[0];
    const newRow = tableBody.insertRow();
    newRow.classList.add("custom-row");

    const taskCell = newRow.insertCell(0);
    taskCell.classList.add("custom-cell");
    const taskInput = document.createElement("input");
    taskInput.type = "text";
    taskInput.placeholder = "write new task";
    taskInput.classList.add("custom-input");
    taskCell.appendChild(taskInput);

    const statusCell = newRow.insertCell(1);
    statusCell.classList.add("custom-cell");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.classList.add("custom-button");
    statusCell.appendChild(doneBtn);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("custom-button");
    statusCell.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("custom-button");
    statusCell.appendChild(deleteBtn);

    const descriptionCell = newRow.insertCell(2);
    descriptionCell.classList.add("custom-cell");
    const descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.placeholder = "write a reminder or something like this";
    descriptionInput.classList.add("custom-input");
    descriptionCell.appendChild(descriptionInput);

    doneBtn.addEventListener("click", function () {
        const taskValue = taskInput.value.trim();
        const descValue = descriptionInput.value.trim();

        if (taskValue === "") {
            alert("fill the task input");
            return;
        }

        taskInput.style.textDecoration = "line-through";
        descriptionInput.disabled = true;
        doneBtn.dataset.done = "true";

        const taskId = newRow.dataset.id || Date.now().toString();
        newRow.dataset.id = taskId;

        const taskData = {
            id: taskId,
            task: taskValue,
            description: descValue,
            done: true
        };

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks = tasks.filter(t => t.id !== taskId);
        tasks.push(taskData);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    });

    
    editBtn.addEventListener("click", function () {
        if (doneBtn.dataset.done === "true") {
            taskInput.style.textDecoration = "none";
            descriptionInput.disabled = false;
            delete doneBtn.dataset.done;
        }
    });

  
    deleteBtn.addEventListener("click", function () {
        const taskId = newRow.dataset.id;
        newRow.remove();

        if (taskId) {
            let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
            tasks = tasks.filter(t => t.id !== taskId);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        }
    });
}

newTask.addEventListener("click", addNewRow);


const themeToggleBtn = document.getElementById("themeToggle");


const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggleBtn.textContent = "light";
} else {
    themeToggleBtn.textContent = "dark";
}

themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggleBtn.textContent = isDark ? "light" : "dark";
});


window.addEventListener("load", function () {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        const tableBody = document.getElementById("table").getElementsByTagName("tbody")[0];
        const newRow = tableBody.insertRow();
        newRow.classList.add("custom-row");
        newRow.dataset.id = task.id;

        const taskCell = newRow.insertCell(0);
        taskCell.classList.add("custom-cell");
        const taskInput = document.createElement("input");
        taskInput.type = "text";
        taskInput.value = task.task;
        taskInput.classList.add("custom-input");
        if (task.done) {
            taskInput.style.textDecoration = "line-through";
        }
        taskCell.appendChild(taskInput);

        const statusCell = newRow.insertCell(1);
        statusCell.classList.add("custom-cell");

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.classList.add("custom-button");
        if (task.done) doneBtn.dataset.done = "true";
        statusCell.appendChild(doneBtn);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("custom-button");
        statusCell.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("custom-button");
        statusCell.appendChild(deleteBtn);

        const descriptionCell = newRow.insertCell(2);
        descriptionCell.classList.add("custom-cell");
        const descriptionInput = document.createElement("input");
        descriptionInput.type = "text";
        descriptionInput.value = task.description;
        descriptionInput.classList.add("custom-input");
        if (task.done) descriptionInput.disabled = true;
        descriptionCell.appendChild(descriptionInput);

     

        doneBtn.addEventListener("click", function () {
            const taskValue = taskInput.value.trim();
            const descValue = descriptionInput.value.trim();

            if (taskValue === "") {
                alert("fill the task input");
                return;
            }

            taskInput.style.textDecoration = "line-through";
            descriptionInput.disabled = true;
            doneBtn.dataset.done = "true";

            const taskId = newRow.dataset.id;

            const taskData = {
                id: taskId,
                task: taskValue,
                description: descValue,
                done: true
            };

            let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
            tasks = tasks.filter(t => t.id !== taskId);
            tasks.push(taskData);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        });

        editBtn.addEventListener("click", function () {
            if (doneBtn.dataset.done === "true") {
                taskInput.style.textDecoration = "none";
                descriptionInput.disabled = false;
                delete doneBtn.dataset.done;
            }
        });

        deleteBtn.addEventListener("click", function () {
            const taskId = newRow.dataset.id;
            newRow.remove();

            if (taskId) {
                let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
                tasks = tasks.filter(t => t.id !== taskId);
                localStorage.setItem("tasks", JSON.stringify(tasks));
            }
        });
    });
});


