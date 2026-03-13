let form = document.getElementById("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let passwordError = document.getElementById("passwordError");
    let confirmError = document.getElementById("confirmError");

    passwordError.textContent = "";
    confirmError.textContent = "";

    let valid = true;

    // Password empty check
    if (password === "") {
        passwordError.textContent = "Password is required";
        valid = false;
    }

    // Confirm password check
    if (confirmPassword === "") {
        confirmError.textContent = "Confirm your password";
        valid = false;
    }
    else if (password !== confirmPassword) {
        confirmError.textContent = "Passwords do not match";
        valid = false;
    }

    if (valid) {
        alert("Account created successfully!");
    }

});