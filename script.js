function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");

    if (taskInput.value === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>
            ${taskInput.value}
            <br>
            <small>${taskDate.value}</small>
        </span>

        <button onclick="completeTask(this)">
            Complete
        </button>

        <button onclick="editTask(this)">
            Edit
        </button>

        <button onclick="deleteTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}

function completeTask(button) {
    button.parentElement.classList.toggle("completed");
}

function deleteTask(button) {
    button.parentElement.remove();
}

function editTask(button) {
    let li = button.parentElement;

    let currentText =
        li.querySelector("span").childNodes[0].textContent.trim();

    let newTask = prompt("Edit Task", currentText);

    if (newTask) {
        li.querySelector("span").childNodes[0].textContent =
            newTask + " ";
    }
}