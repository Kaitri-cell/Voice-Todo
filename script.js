// ============================
// Select Elements
// ============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("tasklist");
const micBtn = document.getElementById("micBtn");
const status = document.getElementById("status");

// ============================
// Speech Recognition Setup
// ============================

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

} else {

    alert("Speech Recognition is not supported in this browser.");

}

// ============================
// Event Listeners
// ============================

// Add task using + button
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});

// Start voice recognition
micBtn.addEventListener("click", function () {

    if (recognition) {
        recognition.start();
    }

});

// ============================
// Voice Recognition Events
// ============================

if (recognition) {

    // Listening Started
    recognition.addEventListener("start", function () {

        micBtn.innerHTML = "⏺";
        status.textContent = "🎤 Listening...";

    });

    // Speech Recognized
    recognition.addEventListener("result", function (event) {

        const speechText = event.results[0][0].transcript;

        console.log("You said:", speechText);

        // Show recognized text in the input box
        taskInput.value = speechText;

        // Let the user edit it if needed
        taskInput.focus();

        status.textContent = "✅ Voice recognized. Edit if needed, then press ➕.";

    });

    // Listening Ended
    recognition.addEventListener("end", function () {

        micBtn.innerHTML = "🎙️";
        status.textContent = "Click 🎙️ and start speaking...";

    });

    // Error Handling
    recognition.addEventListener("error", function (event) {

        console.error(event);

        micBtn.innerHTML = "🎙️";

        status.textContent = "❌ " + event.error;

    });

}

// ============================
// Function to Add Task
// ============================

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    // Create List Item
    const li = document.createElement("li");
    li.classList.add("task");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Task Text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑";
    deleteBtn.classList.add("deleteBtn");

    // Complete Task
    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {

            span.style.textDecoration = "line-through";
            span.style.color = "gray";

        } else {

            span.style.textDecoration = "none";
            span.style.color = "black";

        }

    });

    // Delete Task
    deleteBtn.addEventListener("click", function () {

        li.remove();

    });

    // Add Elements
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add Task to List
    taskList.appendChild(li);

    // Clear Input
    taskInput.value = "";

    // Focus Back to Input
    taskInput.focus();

}