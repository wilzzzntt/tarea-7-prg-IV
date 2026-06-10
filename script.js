const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const countDisplay = document.querySelector('#task-count');
const clearBtn = document.querySelector('#clear-completed');

// Cargar tareas desde localStorage al iniciar
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function updateUI() {
    list.innerHTML = ''; 
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="task-text ${task.completed ? 'done' : ''}">
                ${task.text}
            </span>
            <div>
                <button class="complete-btn" onclick="toggleTask(${index})">
                    ${task.completed ? 'Desmarcar' : 'Completar'}
                </button>
                <button class="delete" onclick="deleteTask(${index})">Eliminar</button>
            </div>
        `;
        list.appendChild(li);
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
    const pending = tasks.filter(t => !t.completed).length;
    countDisplay.innerText = `Pendientes: ${pending}`;
}

    // Guardar en localStorage
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    // Actualizar contador
    const pending = tasks.filter(t => !t.completed).length;
    countDisplay.innerText = `Pendientes: ${pending}`;
// Agregar nueva tarea
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(input.value.trim() === '') return;
    
    tasks.push({ text: input.value, completed: false });
    input.value = '';
    updateUI();
});

// Cambiar estado de tarea
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    updateUI();
}

// Eliminar tarea
function deleteTask(index) {
    tasks.splice(index, 1);
    updateUI();
}

// Limpiar tareas completadas
clearBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.completed);
    updateUI();
});

// Render inicial
updateUI();