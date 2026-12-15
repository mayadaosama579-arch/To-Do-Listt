var taskInput = document.getElementById('taskInput');
var addBtn = document.getElementById('addBtn');
var taskList = document.getElementById('taskList');
var tasksCount = document.getElementById('tasksCount');
var completedCount = document.getElementById('completedCount');
var finishBtn = document.getElementById('finishBtn');
var deleteAllBtn = document.getElementById('deleteAllBtn');
var tasks = JSON.parse(localStorage.getItem('tasks')) || [];
displayTask();


addBtn.addEventListener('click', function () {
    if (taskInput.value.trim() === '') {
         Swal.fire({
            icon: "error",
            title: "No Value To Add",
            text: "Please Add Text To The Input...",
            confirmButtonText: "OK"
        });
        return;
    }

    tasks.push({ name: taskInput.value.trim(), done: false });
    taskInput.value = '';
    displayTask();

    Swal.fire({
        title: "You Added New Task!",
        icon: "success",
        confirmButtonText: "OK"
    });
});

finishBtn.addEventListener('click', function () {
    if (tasks.length===0) {
        return;
    }
    for (var i = 0; i < tasks.length; i++) {
        tasks[i].done = true;
    }
    
    displayTask();
    Swal.fire({
        title: "You Finished All Tasks",
        icon: "success",
        confirmButtonText: "OK"
    });
});

deleteAllBtn.addEventListener('click', function () {
    if (tasks.length===0) {
        return;
    }
    tasks = [];
    displayTask();
    Swal.fire({
        title: "You Deleted All Tasks",
        icon: "success",
        confirmButtonText: "OK"
    });
});

function displayTask() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    var box = '';
    var completed = 0;

    for (var i = 0; i < tasks.length; i++) {
        var line = '';
        if (tasks[i].done) {
            line = 'text-decoration-line-through';
            completed++;
        }

        box += `<div class="d-flex justify-content-between align-items-center bg-white p-2">
                    <span class="text-break ${line}">${tasks[i].name}</span>
                    <button onclick="deleteTask(${i})" class="pink btn btn-sm text-white fw-bold px-2">Delete</button>
                </div>`;
    }

    if (tasks.length === 0) {
        box = '<div class="bg-white p-2 fs-5 text-secondary">No Tasks To Show</div>';
    }

    taskList.innerHTML = box;
    tasksCount.textContent = tasks.length;
    completedCount.textContent = completed;
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTask();
     Swal.fire({
        title: "You Deleted This Tasks",
        icon: "success",
        confirmButtonText: "OK"
    });
}