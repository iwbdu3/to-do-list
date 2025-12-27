// add todo
const todoInput = document.getElementById("todoInput");
const prioritySelect = document.getElementById("prioritySelect");
const submitButton = document.getElementById("submitTodo");

// interface todo & done
const todoList = document.getElementById("todoList");
const doneList = document.getElementById("doneList");

// delete all
const deleteAllBtn = document.getElementById("deleteAllBtn");

// todo modal
const openFormBtn = document.getElementById("openTodoForm");
const closeFormBtn = document.getElementById("closeTodoForm");
const modal = document.getElementById("todoModal");

// array todos
let todos = [];

// function add todos
function addTodo() {
  const title = todoInput.value.trim();
  const priority = prioritySelect.value;

  // validasi input
  if (title === "") {
    alert("Tugas tidak boleh kosong");
    return;
  }

  // new todo
  const newTodo = {
    id: Date.now(),           // unique ID
    title: title,
    priority: priority,
    createdAt: new Date().toISOString(),

    // untuk tes overdue
    // createdAt: "2024-01-01T08:00:00.000Z",
    isDone: false

  };

  todos.push(newTodo);

  renderTodos();

  // reset input
  todoInput.value = "";
  prioritySelect.value = "low";

  modal.classList.add("hidden");
}

// button submit
submitButton.addEventListener("click", addTodo);

// function render todos
function renderTodos() {
  highList.innerHTML = "";
  mediumList.innerHTML = "";
  lowList.innerHTML = "";
  doneList.innerHTML = "";

  todos.forEach((todo) => {
    const todoItem = document.createElement("div");
    const overdue = isOverdue(todo) ? "(Late)" : "";

    todoItem.className = "todo-row";

    todoItem.innerHTML = `
      <label class="todo-item ${todo.isDone ? "done" : ""}">
        <input 
          type="checkbox"
          class="todo-checkbox"
          data-id="${todo.id}"
          ${todo.isDone ? "checked" : ""}
        >
        <span class="custom-checkbox"></span>

        <div class="todo-content">
          <span class="todo-text">
            ${todo.title}
            ${overdue ? `<small class="late">${overdue}</small>` : ""}
          </span>

          <span class="todo-time">
            ${formatDate(todo.createdAt)}
          </span>
        </div>
      </label>

      <button data-id="${todo.id}" class="delete-btn">
        Delete
      </button>
    `;

    // 🔀 LOGIKA PENEMPATAN
    if (todo.isDone) {
      doneList.appendChild(todoItem);
    } else {
      switch (todo.priority) {
        case "high":
          highList.appendChild(todoItem);
          break;
        case "medium":
          mediumList.appendChild(todoItem);
          break;
        case "low":
          lowList.appendChild(todoItem);
          break;
      }
    }
  });

  attachEvents();
}

// time format
function formatDate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}


// function attach events
function attachEvents() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const deleteButtons = document.querySelectorAll(".delete-btn");

    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", toggleTodo);
    });

    deleteButtons.forEach((button) => {
        button.addEventListener("click", deleteTodo);
    });
}

// function toggle todo
function toggleTodo(event) {
  const id = Number(event.target.dataset.id);

  const todo = todos.find((item) => item.id === id);

  if (!todo) return;

  todo.isDone = event.target.checked;

  renderTodos();
}

// function delete 1 task
function deleteTodo(event) {
  const id = Number(event.target.dataset.id);

  todos = todos.filter((todo) => todo.id !== id);

  renderTodos();
}

// function delete all
function deleteAllTodos() {
    if (!confirm("Yakin ingin menghapus semua todo?"))return;

    todos = [];
    renderTodos();
}

// delete all button
deleteAllBtn.addEventListener("click", deleteAllTodos);

// overdue
function isOverdue(todo) {
    const today = new Date().toDateString();
    const todoDate = new Date(todo.createdAt).toDateString();

    return !todo.isDone && todoDate < today;
}

// button open & close form
openFormBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

closeFormBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});