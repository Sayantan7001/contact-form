// CONTACT FORM
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    status.textContent = "❌ Please fill in all fields.";
    status.style.color = "red";
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    status.textContent = "❌ Invalid email format.";
    status.style.color = "red";
    return;
  }

  status.textContent = "✅ Form submitted successfully (demo only).";
  status.style.color = "green";
  form.reset();
});

// TO-DO LIST
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addTaskBtn");
const list = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");

function renderEmptyState() {
  emptyState.style.display = list.children.length ? "none" : "block";
}

function createTodoItem(text) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    li.remove();
    renderEmptyState();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  return li;
}

function addTask() {
  const text = todoInput.value.trim();
  if (!text) return;
  const item = createTodoItem(text);
  list.appendChild(item);
  todoInput.value = "";
  renderEmptyState();
}

addBtn.addEventListener("click", addTask);
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

renderEmptyState();
