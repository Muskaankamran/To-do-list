import supabase from "./supabase.js";

const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");

// Load all tasks from Supabase
async function loadTodos() {
    const { data: todos, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: true });

    if (error) {
        console.log("Load error:", error);
        alert("Error loading tasks: " + error.message);
        return;
    }

    todoList.innerHTML = '';

    todos.forEach(todo => {
        const div = document.createElement('div');
        div.classList.add('col-md-4', 'mb-3');

        const card = document.createElement('div');
        card.classList.add('card', 'p-3');
        if (todo.is_complete) card.classList.add('completed');

        // Display task safely
        const taskTextValue = typeof todo.task === "object" ? JSON.stringify(todo.task) : todo.task;
        const taskText = document.createElement('p');
        taskText.textContent = taskTextValue;
        card.appendChild(taskText);

        // Edit button
        const editBtn = document.createElement('button');
        editBtn.classList.add('btn', 'btn-warning', 'me-2');
        editBtn.textContent = "Edit";
        editBtn.addEventListener('click', async () => {
            const newTask = prompt("Edit task:", taskTextValue);
            if (newTask) await editTask(todo.id, newTask);
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('btn', 'btn-danger');
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener('click', async () => await deleteTask(todo.id));

        card.appendChild(editBtn);
        card.appendChild(deleteBtn);

        div.appendChild(card);
        todoList.appendChild(div);
    });
}

// Add new task
todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const task = taskInput.value.trim();
    if (!task) return;

    const { data, error } = await supabase.from('todos').insert([
        { task: task, is_complete: false } // is_complete added to avoid NOT NULL error
    ]);

    if (error) {
        console.log("Insert error:", error);
        alert("Error adding task: " + error.message);
        return; // Do not clear input if error occurs
    }

    taskInput.value = ''; // Clear input only on success
    loadTodos();
});

// Edit task
async function editTask(id, newTask) {
    const { data, error } = await supabase.from('todos').update({ task: newTask }).eq('id', id);
    if (error) {
        console.log("Edit error:", error);
        alert("Error editing task: " + error.message);
        return;
    }
    loadTodos();
}

// Delete task
async function deleteTask(id) {
    const { data, error } = await supabase.from('todos').delete().eq('id', id);
    if (error) {
        console.log("Delete error:", error);
        alert("Error deleting task: " + error.message);
        return;
    }
    loadTodos();
}

// Initial load
loadTodos();
