let input = document.getElementById("todo-input");
let listItems = document.getElementById("list-items");
let addBtn = document.getElementById("add-btn"); 
let editMode = false;
let currentTaskId = null;
let taskList = [];

function saveData() {
    localStorage.setItem('data',JSON.stringify(taskList));
    console.log(taskList);
}

function loadTasks() {
    let storedTasks = localStorage.getItem('data');
    if (storedTasks) {
        taskList = JSON.parse(storedTasks);
        listItems.innerHTML = '';
        taskList.forEach(task => {
            let li = createTaskElement(task);
            listItems.appendChild(li);
        });
    }
}

function createTaskElement(task) {
    let li = document.createElement("li");
    li.setAttribute("data-id", task.id);

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.status === 'completed';
    checkbox.addEventListener('change', () => {
        toggleStatus(task.id)
    });
    li.appendChild(checkbox);

    let span = document.createElement("span");
    span.textContent = task.text;
    li.appendChild(span);

    let btnContainer = document.createElement("span");
    btnContainer.classList.add("btn-container");

    let editBtn = document.createElement("button");
    editBtn.textContent = 'Edit';
    editBtn.classList.add("edit-btn");
    editBtn.addEventListener('click', () => editTask(task.id));
    btnContainer.appendChild(editBtn);

    let delBtn = document.createElement("button");
    delBtn.textContent = 'Delete';
    delBtn.classList.add("del-btn");
    delBtn.addEventListener('click', () => delTask(task.id));
    btnContainer.appendChild(delBtn);

    li.appendChild(btnContainer); 

    return li;
}

function addTask() {
    document.querySelector(".task-empty").style.display = "none";
    let text = input.value.trim();

    if (text === '') {
        document.querySelector(".task-empty").style.display = "block";
        return;
    }

    if (editMode){
        taskList = taskList.map(task => task.id === currentTaskId ? {...task, text} : task)
        let li = listItems.querySelector(`[data-id='${currentTaskId}']`);
        li.querySelector('span').textContent = text;
        editMode = false;
        currentTaskId = null;
        addBtn.textContent = "Add Task";
        input.value = '';
        saveData();
    }else {

    let newTask = {
        id: new Date(),
        text: text,
        status: "pending"
    }
    taskList.push(newTask);

    let li = createTaskElement(newTask);
    listItems.appendChild(li);

    input.value = "";
    saveData();
}

}

function toggleStatus(id) {
        taskList = taskList.map(task => 
        task.id === id ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending'} : task
    )
    saveData(); 
}

function delTask(id) {
    taskList = taskList.filter(task => task.id !== id);
    let li = listItems.querySelector(`[data-id='${id}']`);
    li.remove();
    saveData();
}

function editTask(id) {
    let task = taskList.find(task => task.id === id);
    input.value = task.text;
    addBtn.textContent = "Add Edited Task";
    editMode = true;
    currentTaskId = id;
}


addBtn.addEventListener("click", addTask);

window.addEventListener("DOMContentLoaded", loadTasks);
