const taskInput = document.getElementById("taskInput");
const addBtn = document.querySelector("button");

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value;

    if (taskText === "") {
        return;
    }

    alert("Đã thêm: " + taskText);

    taskInput.value = "";
});