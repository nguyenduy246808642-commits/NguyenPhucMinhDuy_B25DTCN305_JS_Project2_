const form = document.getElementById("login");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const checkbox = document.getElementById("remember");
const errorEmail = document.getElementById("error-email");
const errorPassword = document.getElementById("error-password");
const errorCheckbox = document.getElementById("error-checkbox");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (inputEmail.value.trim() === "") {
        errorEmail.innerText = "Email không được để trống";
        inputEmail.style.borderColor = "red";
        inputEmail.focus();
        return;
    }

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(inputEmail.value)) {
        errorEmail.innerText = "Email không đúng định dạng";
        inputEmail.style.borderColor = "red";
        inputEmail.focus();
        return;
    }

    errorEmail.innerText = "";
    inputEmail.style.borderColor = "#ccc";

    if (inputPassword.value.trim() === "") {
        errorPassword.innerText = "Mật khẩu không được để trống";
        inputPassword.style.borderColor = "red";
        inputPassword.focus();
        return;
    }

    errorPassword.innerText = "";
    inputPassword.style.borderColor = "#ccc";

    if (!checkbox.checked) {
        errorCheckbox.innerText = "Bạn cần chọn ghi nhớ (demo UX)";
        checkbox.focus();
        return;
    } else {
        errorCheckbox.innerText = "";
    }

    const correctEmail = "admin@gmail.com";
    const correctPassword = "123456";

    if (inputEmail.value !== correctEmail ||inputPassword.value !== correctPassword) {
        errorPassword.innerText = "Email hoặc mật khẩu không đúng";
        inputPassword.style.borderColor = "red";
        inputPassword.focus();
        return;
    }

    alert("Đăng nhập thành công!");
});