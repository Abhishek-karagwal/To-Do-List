const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Add Task
function addTask(){
    if(inputBox.value.trim() === ''){
        alert("You must write something!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = inputBox.value.trim();
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // ×
    li.appendChild(span);

    inputBox.value = "";
    saveData();
}

// Click Events (Complete + Delete)
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
    saveData();
}, false);

// Save Data
function saveData(){
    const data = listContainer.innerHTML.trim();
    if(data === ""){
        localStorage.removeItem("data");
    } else {
        localStorage.setItem("data", data);
    }
}

// Show Data (No null issue)
function showTask(){
    const data = localStorage.getItem("data");
    listContainer.innerHTML = (data && data !== "null") ? data : "";
}

// Load tasks on page load
showTask();

// Enter key support
inputBox.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});