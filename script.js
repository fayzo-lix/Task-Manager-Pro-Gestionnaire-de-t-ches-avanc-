const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* ===============================
   UTILITAIRES
================================ */

function getDateTime() {
    const now = new Date();
    return now.toLocaleDateString("fr-FR") + " " + now.toLocaleTimeString("fr-FR");
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ===============================
   AFFICHAGE
================================ */

function render() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${task.text}</td>
            <td>${task.createdAt}</td>
            <td>${task.updatedAt || "-"}</td>
            <td class="actions">
                <button class="edit">✏️ Modifier</button>
                <button class="delete">🗑️ Supprimer</button>
            </td>
        `;

        tr.querySelector(".edit").onclick = () => editTask(task.id);
        tr.querySelector(".delete").onclick = () => deleteTask(task.id);

        taskList.appendChild(tr);
    });
}

/* ===============================
   AJOUT
================================ */

addBtn.onclick = () => {
    if (input.value.trim() === "") return;

    tasks.push({
        id: Date.now(),
        text: input.value,
        createdAt: getDateTime(),
        updatedAt: null
    });

    input.value = "";
    save();
    render();
};

/* ===============================
   MODIFICATION
================================ */

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt("Modifier la tâche :", task.text);

    if (newText && newText.trim() !== "") {
        task.text = newText;
        task.updatedAt = getDateTime();
        save();
        render();
    }
}

/* ===============================
   SUPPRESSION
================================ */

function deleteTask(id) {
    if (!confirm("Supprimer cette tâche ?")) return;

    tasks = tasks.filter(t => t.id !== id);
    save();
    render();
}

/* ===============================
   INIT
================================ */

render();
