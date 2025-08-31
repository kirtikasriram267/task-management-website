

const API = 'http://localhost:3000/api/tasks';

});


actions.appendChild(toggleBtn);
actions.appendChild(editBtn);
actions.appendChild(delBtn);


div.appendChild(meta);
div.appendChild(actions);
return div;
}


async function loadTasks() {
const container = document.getElementById('tasks');
container.innerHTML = 'Loading...';
try {
const tasks = await fetchTasks();
container.innerHTML = '';
if (!tasks.length) container.textContent = 'No tasks yet.';
tasks.forEach(t => container.appendChild(createTaskElement(t)));
} catch (err) {
container.textContent = 'Failed to load tasks.';
console.error(err);
}
}


function editTask(task) {
const title = prompt('Edit title', task.title);
if (title === null) return; // cancelled
const description = prompt('Edit description', task.description || '');
fetch(`${API}/${task.id}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title, description })
}).then(() => loadTasks());
}


document.getElementById('task-form').addEventListener('submit', async (e) => {
e.preventDefault();
const title = document.getElementById('title').value.trim();
const description = document.getElementById('description').value.trim();
if (!title) return alert('Title required');
await fetch(API, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title, description })
});
document.getElementById('title').value = '';
document.getElementById('description').value = '';
loadTasks();
});


// initial load
loadTasks();