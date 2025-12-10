const API_URL = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";

// Save task
function saveTask(){
    const title = $('#txtTitle').val();
    const description = $('#txtDescription').val();
    const color = $('#selColor').val();
    const date = $('#selDate').val();
    const status = $('#selStatus').val();
    const budget = $('#numBudget').val();

    const data = new Task(title, description, color, date, status, budget);
    console.log(data);

    $.ajax({
        type: "POST",
        url: API_URL,
        data: JSON.stringify(data),
        contentType: "application/json",
        success: function(created){
            console.log("Task created:", created);
        },
        error: function(error){
            console.log("Error:", error);
        }
    });
}

// Load tasks
function loadTask(){
    $.ajax({
        type : "GET",
        url: API_URL,
        dataType: "json",
        success: function (tasks) {
            console.log(tasks);
            //all the objects are being sent to 1 container
            for (let i = 0; i < tasks.length; i++){
                let temp = tasks[i];
                //if(temp.name === "adrian"){
                displayTask(tasks[1]);
                //}
            }   
        }
    });
}
function updateTask() {
    $.ajax({
         type: "PUT",
        url: "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks/1",
        data: JSON.stringify({
        title:"Truitt",
    }),
        contentType:"application/json",
        success: function(response)
    {
        console.log("update success",response)
    },
        error: function(err)
    {
        console.log(err)
    }
    });
}
// Display task on screen
function displayTask(task){
    const data = `
        <div class="task" style="border-color:${task.color}">
            
            <div class="info">
                <h4>${task.title}</h4>
                <p>${task.description}</p>
            </div>
            <label class="status">${task.status}</label>
            <div class="date-budget">
                <label>${task.date}</label>
                <label>${task.budget}</label>
            </div>
            <div class="list"></div>

        </div>
    `;
    $(".list").append(data);
}

// Theme toggle button
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
document.body.classList.add(savedTheme);
toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

// Toggle theme
toggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark");

    if (isDark) {
        document.body.classList.replace("dark", "light");
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    } else {
        document.body.classList.replace("light", "dark");
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    }
});

// Correct unified init()
function init(){
    $('#btnSave').click(saveTask);
    loadTask();
}
window.onload = init;
