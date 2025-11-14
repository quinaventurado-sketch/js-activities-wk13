document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('greetBtn');

    button.addEventListener('click', function() {
        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value;
        const greeting = document.getElementById("greeting");

        if (name && age) {
            greeting.innerText = `Hello, ${name}! You are ${age} years old.`;
        } else {
            greeting.innerText = "Please enter both your name and age.";
        }
    });
});