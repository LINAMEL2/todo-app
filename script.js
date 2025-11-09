// État de l'application
let tasks = [];
let currentFilter = 'all';
let editingTaskId = null;

// Récupération des éléments du DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');
const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const closeModal = document.querySelector('.close-modal');

// Charger les tâches depuis le localStorage au démarrage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
}

// Sauvegarder les tâches dans le localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Générer un ID unique pour chaque tâche
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Ajouter une nouvelle tâche
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Veuillez entrer une tâche !');
        return;
    }

    const newTask = {
        id: generateId(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    taskInput.value = '';
    saveTasks();
    renderTasks();
    updateStats();
    
    // Focus sur l'input pour une nouvelle tâche
    taskInput.focus();
}

// Modifier une tâche
function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        editingTaskId = taskId;
        editInput.value = task.text;
        editModal.classList.add('show');
        editInput.focus();
        editInput.select();
    }
}

// Sauvegarder la modification
function saveEdit() {
    const taskText = editInput.value.trim();
    
    if (taskText === '') {
        alert('Veuillez entrer une tâche !');
        return;
    }

    const taskIndex = tasks.findIndex(t => t.id === editingTaskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].text = taskText;
        saveTasks();
        renderTasks();
        updateStats();
        closeEditModal();
    }
}

// Fermer le modal d'édition
function closeEditModal() {
    editModal.classList.remove('show');
    editingTaskId = null;
    editInput.value = '';
}

// Supprimer une tâche
function deleteTask(taskId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Basculer l'état de complétion d'une tâche
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Filtrer les tâches
function filterTasks(filter) {
    currentFilter = filter;
    
    // Mettre à jour les boutons de filtre
    filterBtns.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTasks();
}

// Afficher les tâches
function renderTasks() {
    // Filtrer les tâches selon le filtre actuel
    let filteredTasks = tasks;
    
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }
    
    // Vider la liste
    todoList.innerHTML = '';
    
    // Afficher l'état vide si aucune tâche
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
        
        // Créer les éléments de tâche
        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `todo-item ${task.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    onchange="toggleTask('${task.id}')"
                >
                <span class="todo-text">${escapeHtml(task.text)}</span>
                <div class="todo-actions">
                    <button class="btn-edit" onclick="editTask('${task.id}')">Modifier</button>
                    <button class="btn-delete" onclick="deleteTask('${task.id}')">Supprimer</button>
                </div>
            `;
            
            todoList.appendChild(li);
        });
    }
}

// Échapper le HTML pour éviter les injections XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Mettre à jour les statistiques
function updateStats() {
    const total = tasks.length;
    const active = tasks.filter(t => !t.completed).length;
    const completed = tasks.filter(t => t.completed).length;
    
    totalCount.textContent = total;
    activeCount.textContent = active;
    completedCount.textContent = completed;
}

// Événements
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterTasks(btn.dataset.filter);
    });
});

saveEditBtn.addEventListener('click', saveEdit);

cancelEditBtn.addEventListener('click', closeEditModal);

closeModal.addEventListener('click', closeEditModal);

editInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveEdit();
    } else if (e.key === 'Escape') {
        closeEditModal();
    }
});

// Fermer le modal en cliquant en dehors
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Rendre les fonctions accessibles globalement pour les événements onclick
window.toggleTask = toggleTask;
window.editTask = editTask;
window.deleteTask = deleteTask;

// Initialiser l'application
loadTasks();
updateStats();
taskInput.focus();

