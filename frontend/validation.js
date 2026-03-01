const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    const email = form.querySelector("input[type='email']").value;
    const password = form.querySelector("input[type='password']").value;

    if (email === "" || password === "") {
        alert("All fields are required!");
        e.preventDefault();
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Enter valid email!");
        e.preventDefault();
    }
});"// Demo PR validation commit" 
