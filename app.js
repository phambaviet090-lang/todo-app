const taskInput = document.getElementById("taskInput");
const addBtn = document.querySelector("button");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value;

    if (taskText === "") {
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button class="deleteBtn">X</button>
    `;

    const deleteBtn = li.querySelector(".deleteBtn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    taskList.appendChild(li);

    taskInput.value = "";
});