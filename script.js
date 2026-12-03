const form = document.querySelector('form');

/*form.addEventListener('submit', function(event) {
    event.preventDefault();
    console.log('Form submitted!');
});*/
/*const task = document.querySelector('#task');
const subject = document.getElementById('subject');
const result = document.getElementById('results');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const newTask = document.createElement("p");
    newTask.textContent = task.value + ' - ' + subject.value;
    result.append(newTask);
    form.reset();
});*/
const task = document.querySelector('#task');
const subject = document.getElementById('subject');
const result = document.getElementById('results');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const taskCard = document.createElement("div");
    taskCard.classList.add("task-card");
    const taskText = document.createElement("p");
    taskText.textContent = task.value + ' - ' + subject.value;
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener('click', function() {
        taskCard.remove();
    });
    taskCard.append(taskText, deleteButton);
    result.append(taskCard);
    form.reset();
});