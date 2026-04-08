const API = "http://43.204.23.39:5000";;

function createTaskElement(task) {
    const div = document.createElement("div");
    div.className = "task";
    div.id = task.taskId;
    div.innerText = task.text;
    div.draggable = true;

    div.addEventListener("dragstart", e => {
        e.dataTransfer.setData("id", div.id);
    });

    return div;
}

async function loadTasks() {
    const res = await fetch(`${API}/tasks`);
    const tasks = await res.json();

    tasks.forEach(task => {
        const column = document.getElementById(task.status);
        column.appendChild(createTaskElement(task));
    });
}

async function addTask() {
    const input = document.getElementById("taskInput");

    const task = {
        taskId: Date.now().toString(),
        text: input.value,
        status: "todo"
    };

    await fetch(`${API}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
    });

    document.getElementById("todo")
        .appendChild(createTaskElement(task));

    input.value = "";
}

document.querySelectorAll(".column").forEach(column => {

    column.addEventListener("dragover", e => e.preventDefault());

    column.addEventListener("drop", async e => {

        const id = e.dataTransfer.getData("id");

        const task = document.getElementById(id);

        column.appendChild(task);

        await fetch(`${API}/update`, {

            method: "POST",

            headers: { "Content-Type": "application/json" },

            body: JSON.stringify({
                taskId: id,
                status: column.id
            })

        });

    });

});

loadTasks();