// ------------------------------
// Part 1: Event Handling
// ------------------------------

// Greet Button Click
document.getElementById("greetBtn").addEventListener("click", function() {
    alert("Hello! 👋 Welcome to the interactive demo!");
});

// Change box color on mouseover
document.getElementById("colorBox").addEventListener("mouseover", function() {
    this.style.backgroundColor = "lightblue";
    this.textContent = "Nice!";
});

document.getElementById("colorBox").addEventListener("mouseout", function() {
    this.style.backgroundColor = "lightgray";
    this.textContent = "Hover over me!";
});

// ------------------------------
// Part 2: Interactive Elements
// ------------------------------

// Light/Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

// Counter
let count = 0;
document.getElementById("counterBtn").addEventListener("click", function() {
    count++;
    document.getElementById("counterDisplay").textContent = count;
});

// ------------------------------
// Part 3: Form Validation
// ------------------------------
document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop form from submitting

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let errors = [];

    // Name validation
    if (name.length < 2) {
        errors.push("Name must be at least 2 characters.");
    }

    // Email validation
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    // Password validation
    if (password.length < 6) {
        errors.push("Password must be at least 6 characters.");
    }

    // Show errors or success
    let errorBox = document.getElementById("errorMessages");
    errorBox.innerHTML = "";

    if (errors.length > 0) {
        errors.forEach(err => {
            let p = document.createElement("p");
            p.textContent = err;
            p.style.color = "red";
            errorBox.appendChild(p);
        });
    } else {
        alert("✅ Form submitted successfully!");
        this.reset(); // clear form after submission
    }
});

