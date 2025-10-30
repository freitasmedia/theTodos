import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";

//Hämta element

const app = document.getElementById("app");
const addBtn = document.getElementById("addBtn");
const input = document.getElementById("newTodo");
const deleteAllBtn = document.getElementById("deleteAll");
const ul = document.getElementById("doList");

// Todo-klass

class Todo {
  text;
  done;

  constructor(text, done = false) {
    this.text = text;
    this.done = done;
  }
}

let todos = [];

//Rendera listan

function renderTodos() {
  ul.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center m-3";
    li.textContent = todo.text;

    if (todo.done) {
      li.style.opacity = "0.5";
    }

    const doneBtn = document.createElement("button");
    doneBtn.textContent = todo.done ? "Gör om" : "Klar";
    doneBtn.className = todo.done
      ? "btn btn-danger btn-sm"
      : "btn btn-success btn-sm";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Ta bort";
    deleteBtn.className = "btn btn-outline-secondary btn-sm";

    const btnContainer = document.createElement("div");
    btnContainer.className = "d-flex gap-2";
    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(btnContainer);
    ul.appendChild(li);

    doneBtn.addEventListener("click", () => {
      todos[index].done = !todos[index].done;
      renderTodos();
      console.log(todos);
    });

    deleteBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      renderTodos();
    });
  });
}
//Lägg till To Do's

addBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (text !== "") {
    const newTodo = new Todo(text);
    todos.push(newTodo);
    renderTodos();
    input.value = "";
  }
});

//Ta bort hela listan

deleteAllBtn.addEventListener("click", () => {
  todos = [];
  renderTodos();
});

//Ta bort enskilda

// const undoBtn = document.createElement("button");
// undoBtn.textContent = "Gör om";
// undoBtn.className = "btn btn-danger btn-sm";

// const btnContainer = document.createElement("div");
// btnContainer.className = "d-flex gap-2";
// btnContainer.appendChild(undoBtn);
// btnContainer.appendChild(doneBtn);

//     undoBtn.addEventListener("click", () => {
//       li.style.opacity = 1.05;
//     });
//   });
//   input.value = "";
// }

//ul.className = "todoList";

// const div = document.createElement("div");
// div.className = "todoResult";

// div.appendChild(ul);
// app.appendChild(div);
