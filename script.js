// Load tasks from server
async function loadTasks() {
    const res = await fetch('/tasks');
    const tasks = await res.json();
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.onchange = () => toggleComplete(index, checkbox.checked);

        // Task text or input
        const span = document.createElement('span');
        span.textContent = task.name;
        if (task.completed) span.style.textDecoration = 'line-through';

        // Edit button
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = task.name;
            input.onkeydown = async (e) => {
                if (e.key === 'Enter') {
                    await editTask(index, input.value.trim());
                }
            };
            li.replaceChild(input, span);
            input.focus();
            // Save on blur
            input.onblur = async () => {
                if (input.value.trim() && input.value.trim() !== task.name) {
                    await editTask(index, input.value.trim());
                } else {
                    loadTasks();
                }
            };
        };

        // Delete button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => deleteTask(index);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// Add task
async function addTask() {
    const input = document.getElementById('taskInput');
    if (!input.value.trim()) return;

    await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: input.value.trim() })
    });

    input.value = '';
    loadTasks();
}

// Toggle completion
async function toggleComplete(index, completed) {
    await fetch(`/tasks/${index}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed })
    });
    loadTasks();
}
async function editTask(index, newName) {
    if (!newName) return;
    await fetch(`/tasks/${index}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName })
    });
    loadTasks();
}

async function deleteTask(index) {
    await fetch(`/tasks/${index}`, {
        method: 'DELETE'
    });
    loadTasks();
}

// Initial load
window.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    // Allow pressing Enter in the input to add a task
    const input = document.getElementById('taskInput');
    if (input) {
        input.addEventListener('keydown', async (e) => {
            if (e.key === 'Enter') {
                await addTask();
            }
        });
    }
});
