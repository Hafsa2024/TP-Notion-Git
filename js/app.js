// ============================================================
//  app.js – Logique de la To-Do List
//  TP Notion + Git | ENSA-BM | Pr. BE.ELBAGHAZAOUI
//
//  Fonctionnalités (= branches Git du TP) :
//    feature/add-task     → addTask()
//    feature/delete-task  → deleteTask()
//    feature/mark-done    → toggleTask()
// ============================================================

// ---------------------------------------------------------------
//  État de l'application
// ---------------------------------------------------------------
let tasks      = JSON.parse(localStorage.getItem("tasks") || "[]");
let currentFilter = "all";

// ---------------------------------------------------------------
//  FEATURE 1 : Ajouter une tâche (branche feature/add-task)
// ---------------------------------------------------------------
function addTask() {
    const input    = document.getElementById("taskInput");
    const errorMsg = document.getElementById("errorMsg");
    const text     = input.value.trim();

    // Validation
    if (!text) {
        errorMsg.classList.remove("hidden");
        input.focus();
        return;
    }
    errorMsg.classList.add("hidden");

    // Créer l'objet tâche
    const task = {
        id:        Date.now(),
        text:      text,
        done:      false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);
    saveTasks();
    render();

    // Réinitialiser l'input
    input.value = "";
    input.focus();
}

// Permettre la validation avec la touche Entrée
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("taskInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") addTask();
    });
    render();
});

// ---------------------------------------------------------------
//  FEATURE 2 : Supprimer une tâche (branche feature/delete-task)
// ---------------------------------------------------------------
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    render();
}

// ---------------------------------------------------------------
//  FEATURE 3 : Marquer comme terminée (branche feature/mark-done)
// ---------------------------------------------------------------
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveTasks();
        render();
    }
}

// ---------------------------------------------------------------
//  Filtrage des tâches
// ---------------------------------------------------------------
function filterTasks(btn) {
    // Mettre à jour le bouton actif
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    render();
}

function getFilteredTasks() {
    switch (currentFilter) {
        case "active": return tasks.filter(t => !t.done);
        case "done":   return tasks.filter(t =>  t.done);
        default:       return tasks;
    }
}

// ---------------------------------------------------------------
//  Rendu de l'interface
// ---------------------------------------------------------------
function render() {
    const list       = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyState");
    const filtered   = getFilteredTasks();

    // Vider la liste
    list.innerHTML = "";

    if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        filtered.forEach(task => {
            list.appendChild(createTaskItem(task));
        });
    }

    // Mettre à jour les compteurs
    document.getElementById("totalCount").textContent =
        `${tasks.length} tâche(s)`;
    document.getElementById("doneCount").textContent =
        `${tasks.filter(t => t.done).length} terminée(s)`;
}

function createTaskItem(task) {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " done" : ""}`;
    li.dataset.id = task.id;

    li.innerHTML = `
        <input
            type="checkbox"
            class="task-check"
            ${task.done ? "checked" : ""}
            onchange="toggleTask(${task.id})"
            title="Marquer comme ${task.done ? 'en cours' : 'terminée'}"
        />
        <span class="task-text">${escapeHtml(task.text)}</span>
        <div class="task-actions">
            <button class="btn btn-danger" onclick="deleteTask(${task.id})" title="Supprimer">
                🗑️
            </button>
        </div>
    `;

    return li;
}

// ---------------------------------------------------------------
//  Persistance locale (localStorage)
// ---------------------------------------------------------------
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------------------------------------------------------
//  Utilitaire – Sécurité XSS
// ---------------------------------------------------------------
function escapeHtml(text) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}
