// Wait for the full HTML document to load before running the script
document.addEventListener('DOMContentLoaded', function () {
  
  // Select DOM Elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  function addTask() {
    
    const taskText = taskInput.value.trim();

    
    if (taskText === "") {
      alert("Please enter a task");
      return;
    }

    
    const li = document.createElement('li');
    li.textContent = taskText;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = "Remove";
     removeBtn.classList.add('remove-btn');

    
    removeBtn.onclick = function () {
      taskList.removeChild(li);
    };

    
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    taskInput.value = "";
  }

  addButton.addEventListener('click', addTask);

  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  
  addTask();

});

document.addEventListener('DOMContentLoaded', function () {

  // Select DOM elements (must match your HTML)
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Load tasks from Local Storage when page loads
  loadTasks();

  // ===== FUNCTION: Load saved tasks =====
  function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.forEach(taskText => addTask(taskText, false)); 
    // false = do NOT save again
  }

  // ===== FUNCTION: Add new task =====
  function addTask(taskText = null, save = true) {
    // If no taskText provided (user typing), get from input
    if (taskText === null) {
      taskText = taskInput.value.trim();
    }

    // Validate input
    if (taskText === "") {
      alert("Please enter a task");
      return;
    }

    // Create new list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create Remove Button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = "Remove";

    removeBtn.classList.add('remove-btn');


    removeBtn.onclick = function () {
      taskList.removeChild(li);
      removeTaskFromStorage(taskText);
    };

    
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    if (save) {
      saveTaskToStorage(taskText);
    }

    taskInput.value = "";
  }

  function saveTaskToStorage(taskText) {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }


  function removeTaskFromStorage(taskText) {
    let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');


    storedTasks = storedTasks.filter(task => task !== taskText);

    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }

  
  addButton.addEventListener('click', function () {
    addTask();
  });

  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

});
