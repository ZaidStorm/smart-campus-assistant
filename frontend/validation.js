document.getElementById("loginForm").addEventListener("submit", function(e) {
    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    if (email === "" || password === "") {
        alert("All fields are required!");
        e.preventDefault();
    }
});

const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if (!email.match(emailPattern)) {
    alert("Enter valid email!");
    e.preventDefault();
}