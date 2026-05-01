let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

// load tasks
window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(t => addTask(t.text, t.done));
};

// enter key
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();

    let text = input.value.trim();
    if (!text) return;

    addTask(text, false);
    save();

    input.value = "";
  }
});

function addTask(text, done) {
  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = text;
  if (done) span.classList.add("completed");

  let check = document.createElement("input");
  check.type = "checkbox";
  check.checked = done;

  check.onchange = function () {
    span.classList.toggle("completed");
    save();
  };

  let edit = document.createElement("button");
  edit.innerText = "Edit";

  edit.onclick = function () {
    let inp = document.createElement("input");
    inp.value = span.innerText;

    li.replaceChild(inp, span);
    inp.focus();

    inp.onkeydown = function (e) {
      if (e.key === "Enter") {
        span.innerText = inp.value;
        li.replaceChild(span, inp);
        save();
      }
    };

    inp.onblur = function () {
      span.innerText = inp.value;
      li.replaceChild(span, inp);
      save();
    };
  };

  let del = document.createElement("button");
  del.innerText = "Delete";

  del.onclick = function () {
    li.remove();
    save();
  };

  let div = document.createElement("div");
  div.append(check, edit, del);

  li.append(span, div);
  list.appendChild(li);
}

function save() {
  let data = [];

  document.querySelectorAll("li").forEach(li => {
    let text = li.querySelector("span").innerText;
    let done = li.querySelector("input").checked;
    data.push({ text, done });
  });

  localStorage.setItem("tasks", JSON.stringify(data));
}