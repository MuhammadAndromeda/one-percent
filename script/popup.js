const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Tambah task
addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return alert("Task tidak boleh kosong!");

    chrome.storage.local.get(["tasks"], (data) => {
        const tasks = data.tasks || [];
        tasks.push({ text, done: false });
        chrome.storage.local.set({ tasks }, () => {
        renderTasks(tasks);
        });
    });

    taskInput.value = "";
});

// Render ulang list
function renderTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className =
        "w-full flex items-center justify-between bg-gray-800 p-2 rounded cursor-pointer";

        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = task.done ? "line-through text-gray-400" : "";

        // Toggle done on click
        span.addEventListener("click", () => {
        tasks[index].done = !tasks[index].done;
        chrome.storage.local.set({ tasks }, () => renderTasks(tasks));
        });

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "Remove";
        delBtn.className = "ml-2 text-red-400 hover:text-red-600";
        delBtn.addEventListener("click", () => {
        tasks.splice(index, 1);
        chrome.storage.local.set({ tasks }, () => renderTasks(tasks));
        });

        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// Load awal
chrome.storage.local.get(["tasks"], (data) => {
  renderTasks(data.tasks || []);
});
