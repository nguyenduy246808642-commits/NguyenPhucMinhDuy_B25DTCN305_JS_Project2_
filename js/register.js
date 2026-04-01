const form = document.getElementById("register-form");
const inputName = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const inputConfirm = document.getElementById("confirm-password");
const checkbox = document.getElementById("agree");
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");
const errorPassword = document.getElementById("error-password");
const errorConfirm = document.getElementById("error-confirm");
const errorCheckbox = document.getElementById("error-checkbox");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (inputName.value.trim() === "") {
        errorName.innerText = "Họ tên không được để trống";
        inputName.style.borderColor = "red";
        inputName.focus();
        return;
    } else {
        errorName.innerText = "";
        inputName.style.borderColor = "#ccc";
    }

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (inputEmail.value.trim() === "") {
        errorEmail.innerText = "Email không được để trống";
        inputEmail.style.borderColor = "red";
        inputEmail.focus();
        return;
    } else if (!regexEmail.test(inputEmail.value)) {
        errorEmail.innerText = "Email không đúng định dạng";
        inputEmail.style.borderColor = "red";
        inputEmail.focus();
        return;
    } else {
        errorEmail.innerText = "";
        inputEmail.style.borderColor = "#ccc";
    }

    let regexPass = /^(?=.*[!@#$%^&*]).{8,}$/;
    if (inputPassword.value === "") {
        errorPassword.innerText = "Mật khẩu không được để trống";
        inputPassword.style.borderColor = "red";
        inputPassword.focus();
        return;
    } else if (!regexPass.test(inputPassword.value)) {
        errorPassword.innerText = "Ít nhất 8 ký tự + ký tự đặc biệt";
        inputPassword.style.borderColor = "red";
        inputPassword.focus();
        return;
    } else {
        errorPassword.innerText = "";
        inputPassword.style.borderColor = "#ccc";
    }

    if (inputConfirm.value === "") {
        errorConfirm.innerText = "Xác nhận mật khẩu không được để trống";
        inputConfirm.style.borderColor = "red";
        inputConfirm.focus();
        return;
    } else if (inputConfirm.value !== inputPassword.value) {
        errorConfirm.innerText = "Mật khẩu không trùng khớp";
        inputConfirm.style.borderColor = "red";
        inputConfirm.focus();
        return;
    } else {
        errorConfirm.innerText = "";
        inputConfirm.style.borderColor = "#ccc";
    }

   if (!checkbox.checked) {
        errorCheckbox.innerText = "Bạn phải đồng ý điều khoản";
        checkbox.focus();
    return;
    } else {
        errorCheckbox.innerText = "";
    }

    alert("Thành công");
});