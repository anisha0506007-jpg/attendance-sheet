const btn = document.querySelector(".btn");
const email = document.getElementById("email");
const pass = document.getElementById("pass");

const correct_mail = "anisha12@gmail.com";
const correct_password = "anisha12";

btn.addEventListener("click", function () {
    if (email.value === correct_mail && pass.value === correct_password) {
        window.location.href = "attendance.html";
    } else {
        alert("Wrong email or password");
    }
});