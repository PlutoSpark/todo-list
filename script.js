let input = document.querySelector("#input");
let ulList = document.querySelector("#ul-container");

function addTask() {
  if (input.value.trim() === "") {
    alert("Write Something");
    return;
  }
  
  let li = document.createElement("li");
  li.innerHTML = input.value;
  ulList.appendChild(li);
  
  let span = document.createElement("span");
  span.innerHTML = "\u00d7";
  li.appendChild(span);
  
  input.value = "";
  saveData();
}

ulList.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

function saveData() {
  localStorage.setItem("data", ulList.innerHTML);
}

function showTask() {
  ulList.innerHTML = localStorage.getItem("data") || "";
}

showTask();