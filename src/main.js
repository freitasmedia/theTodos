import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";

//Hämta checkboxarna och items

const checkbox1 = document.getElementById("firstcheckbox");
const item1 = document.getElementById("item-1");

const checkbox2 = document.getElementById("secondcheckbox");
const item2 = document.getElementById("item-2");

const checkbox3 = document.getElementById("thirdcheckbox");
const item3 = document.getElementById("item-3");

const checkbox4 = document.getElementById("fourthcheckbox");
const item4 = document.getElementById("item-4");

const checkbox5 = document.getElementById("fifthcheckbox");
const item5 = document.getElementById("item-5");

//Listor

let checkboxes = [checkbox1, checkbox2, checkbox3, checkbox4, checkbox5];

//Ta bort klickade to do's

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      checkbox.closest("li").remove();
    }
  });
});
