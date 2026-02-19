document.addEventListener("DOMContentLoaded", loadTasks);

// ADD TASK
function addTask(){
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if(text === "") return;

    createTask(text,false);
    updateStorage();
    input.value="";
}

// CREATE TASK
function createTask(text, completed){

    let li = document.createElement("li");

    // checkbox
    let check = document.createElement("input");
    check.type = "checkbox";
    check.checked = completed;

    // task text
    let span = document.createElement("span");
    span.textContent = text;

    if(completed){
        span.classList.add("completed");
    }

    // checkbox event
    check.onchange = function(){
        span.classList.toggle("completed");
        updateStorage();
    };

    // delete button
    let del = document.createElement("button");
    del.textContent = "X";
    del.className = "delete";

    del.onclick = function(){
        li.remove();
        updateStorage();
    };

    li.append(check, span, del);
    document.getElementById("taskList").appendChild(li);

    updateCounts();
}

// UPDATE STORAGE
function updateStorage(){

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li=>{
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("input").checked
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    updateCounts();
}

// LOAD TASKS
function loadTasks(){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task=>{
        createTask(task.text, task.completed);
    });

    updateCounts();
}

// UPDATE COUNTS (TOTAL / DONE / PENDING)
function updateCounts(){

    let all = document.querySelectorAll("#taskList li").length;
    let done = document.querySelectorAll("#taskList input:checked").length;

    document.getElementById("total").textContent = all;
    document.getElementById("done").textContent = done;
    document.getElementById("pending").textContent = all - done;
}
