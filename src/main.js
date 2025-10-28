import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";

//Hämta element

const app = document.getElementById("app");
const addBtn = document.getElementById("addBtn");
const input = document.getElementById("newTodo");
const deleteAllBtn = document.getElementById("deleteAll");

// Skapa UL

const ul = document.getElementById("doList");
ul.className = "todoList";

const div = document.createElement("div");
div.className = "todoResult";

div.appendChild(ul);
app.appendChild(div);

//Lägg till To Do's

addBtn.addEventListener("click", () => {
  const listItem = input.value;

  if (listItem !== "") {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center m-3";
    li.innerHTML = listItem;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Klar";
    doneBtn.className = "btn btn-success btn-sm";

    const undoBtn = document.createElement("button");
    undoBtn.textContent = "Gör om";
    undoBtn.className = "btn btn-danger btn-sm";

    const btnContainer = document.createElement("div");
    btnContainer.className = "d-flex gap-2";
    btnContainer.appendChild(undoBtn);
    btnContainer.appendChild(doneBtn);

    li.appendChild(btnContainer);
    ul.appendChild(li);

    doneBtn.addEventListener("click", () => {
      li.style.opacity = "0.5";

      undoBtn.addEventListener("click", () => {
        li.style.opacity = 1.05;
      });
    });
    input.value = "";
  }
});

//Ta bort hela listan

deleteAllBtn.addEventListener("click", () => {
  ul.innerHTML = "";
});

//Ta bort enskilda
