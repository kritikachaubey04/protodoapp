const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');

// Load data from LocalStorage
let todos = JSON.parse(localStorage.getItem('myTodos')) || [];

function saveAndRender() {
    localStorage.setItem('myTodos', JSON.stringify(todos));
    render();
}

function render(filter = 'all') {
    todoList.innerHTML = '';
    
    const filteredTodos = todos.filter(t => {
        if (filter === 'active') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
    });

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span>${todo.text}</span>
            <div class="actions">
                <i class="fas fa-check" onclick="toggleTodo(${index})"></i>
                <i class="fas fa-trash" onclick="deleteTodo(${index})"></i>
            </div>
        `;
        todoList.appendChild(li);
    });
}

function addTodo() {
    if (input.value.trim() === '') return;
    todos.push({ text: input.value, completed: false });
    input.value = '';
    saveAndRender();
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveAndRender();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveAndRender();
}

// Event Listeners
addBtn.addEventListener('click', addTodo);
input.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTodo(); });

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        render(btn.dataset.filter);
    });
});

// Set Date
document.getElementById('date-display').innerText = new Date().toDateString();

// Initial Render
render();