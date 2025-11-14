document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("btn");

    button.addEventListener("click", function () {
        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value;
        const course = document.getElementById("course").value;

        const result = `Hello, ${name}! You are ${age} years old and enrolled in ${course}.`;
        document.getElementById("result").textContent = result;
    });
});