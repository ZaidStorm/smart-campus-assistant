document.getElementById("loginForm").addEventListener("submit", function(e) {
    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    if (email === "" || password === "") {
        alert("All fields are required!");
        e.preventDefault();
    }
});