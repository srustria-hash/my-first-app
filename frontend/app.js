const API = 'http://localhost:3000';

async function loadTasks() {
  const res = await fetch(`${API}/tasks`);
  const tasks = await res.json();
  document.getElementById('taskList').innerHTML = '';
  tasks.forEach(task => renderTask(task));
}

async function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;

  await fetch(`${API}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  input.value = '';
  loadTasks();
}

function renderTask(task) {
  const list = document.getElementById('taskList');
  const item = document.createElement('li');
  item.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding:8px 0;';
  item.innerHTML = `
    <span onclick="toggleDone(${task.id})" style="cursor:pointer; text-decoration:${task.done ? 'line-through' : 'none'}; color:${task.done ? '#888' : '#222'}">
      ${task.text}
    </span>
    <button onclick="deleteTask(${task.id})" style="color:red; border:none; background:none; font-size:20px; cursor:pointer;">×</button>
  `;
  list.appendChild(item);
}

async function toggleDone(id) {
  await fetch(`${API}/tasks/${id}`, { method: 'PUT' });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
  loadTasks();
}

document.addEventListener('DOMContentLoaded', loadTasks);