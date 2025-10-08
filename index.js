

document.getElementById("connect").addEventListener("click", function(event) {


    let email = document.getElementById("email");
    let pass = document.getElementById("pass");
    let name = document.getElementById("name");
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/; // email pattern 

    // Basic validation checks
    if (name.value.trim() === "") {
        alert("Please enter your name");
        name.focus();
    } else if (email.value.trim() === "") {
        alert("Please enter your email");
        email.focus();
    } else if (!email.value.match(emailPattern)) {
        alert("Please enter a valid email address");
        email.focus();
    } else if (pass.value.trim() === "") {
        alert("Please enter your password");
        pass.focus();
    } else if (pass.value.length < 6) {
        alert("Password must be at least 6 characters long");
        pass.focus();
    } else {
        alert("THANKS FOR CONNECTING");
        name.value = "";
        email.value = "";
        pass.value = "";
    }
});
