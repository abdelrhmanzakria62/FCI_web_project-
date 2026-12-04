function checkForm() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var message = document.getElementById("message");

    if (username == "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your username";
    } else if (username.indexOf("@") == -1 || username.indexOf(".") == -1) {
        message.style.color = "red";
        message.innerHTML = "Username must be a valid email";
    } else if (password == "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your password";
    } else if (password.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 6 characters";
    } else {
        message.style.color = "green";
        message.innerHTML = "Login successful";
    }
}
