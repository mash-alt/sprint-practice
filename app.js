// ── State ──────────────────────────────────────────────
const tasks = [];

// ── DOM refs ───────────────────────────────────────────
const taskInput  = document.getElementById('taskInput');
const addBtn     = document.getElementById('addBtn');
const taskList   = document.getElementById('taskList');
const emptyMsg   = document.getElementById('emptyMsg');

// ── Functions ──────────────────────────────────────────

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text, done: false });
  taskInput.value = '';
  render();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.done = !task.done;
  render();
}

function deleteTask(id) {
  const index = tasks.findIndex(t => t.id === id);
  if (index !== -1) tasks.splice(index, 1);
  render();
}

function render() {
  taskList.innerHTML = '';
  emptyMsg.style.display = tasks.length === 0 ? 'block' : 'none';

  tasks.forEach(task => {
    const li       = document.createElement('li');
    const checkbox = document.createElement('input');
    const span     = document.createElement('span');
    const delBtn   = document.createElement('button');

    if (task.done) li.classList.add('done');

    checkbox.type    = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    span.textContent = task.text;

    delBtn.textContent = '✕';
    delBtn.className   = 'delete-btn';
    delBtn.title       = 'Delete task';
    delBtn.addEventListener('click', () => deleteTask(task.id));

    li.append(checkbox, span, delBtn);
    taskList.appendChild(li);
  });
}

// ── Event listeners ────────────────────────────────────
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ── Initial render ─────────────────────────────────────
render();
