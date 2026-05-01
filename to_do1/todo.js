let form = document.getElementById("taskForm");
let input = document.getElementById("textInput");
let list = document.getElementById("taskList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let taskText = input.value.trim();
    if (taskText === "") return;

    addTask(taskText);
    input.value = "";
});

function addTask(text) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = text;

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.addEventListener("change", function () {
        span.classList.toggle("completed");
    });

    let editbtn = document.createElement("button");
    editbtn.innerText = "Edit";

    editbtn.addEventListener("click", function () {
        let editInput = document.createElement("input");
        editInput.value = span.innerText;

        li.replaceChild(editInput, span);
        editInput.focus();

        editInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                span.innerText = editInput.value.trim() || span.innerText;
                li.replaceChild(span, editInput);
            }
        });
    });
    editbtn.style.borderRadius="5px";

    let deletebtn = document.createElement("button");
    deletebtn.innerText = "Delete";

    deletebtn.addEventListener("click", function () {
        li.remove();
    });
    deletebtn.style.borderRadius="5px";

    let controls = document.createElement("div");
    controls.appendChild(checkbox);
    controls.appendChild(editbtn);
    controls.appendChild(deletebtn);

    li.appendChild(span);
    li.appendChild(controls);

    list.appendChild(li);
}