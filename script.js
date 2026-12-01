const form = document.querySelector('form');

/*form.addEventListener('submit', function(event) {
    event.preventDefault();
    console.log('Form submitted!');
});*/
const task = document.querySelector('#task');
const subject = document.getElementById('subject');
const result = document.getElementById('results');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const newTask = document.createElement("p");
    newTask.textContent = task.value + ' - ' + subject.value;
    result.append(newTask);
    form.reset();
});