function showLogin() {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");

    document.querySelectorAll(".auth-tab")[0].classList.add("active");
    document.querySelectorAll(".auth-tab")[1].classList.remove("active");
}

function showRegister() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");

    document.querySelectorAll(".auth-tab")[1].classList.add("active");
    document.querySelectorAll(".auth-tab")[0].classList.remove("active");
}
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const loginUser = document.getElementById("loginUser").value;
    const loginPass = document.getElementById("loginPass").value;

    const savedEmail = localStorage.getItem("userEmail");
    const savedPass = localStorage.getItem("userPass");

    if (loginUser === savedEmail && loginPass === savedPass) {
        alert("Đăng nhập thành công!");
        window.location.href = "index.html";

    } else {
        alert("Sai tài khoản hoặc mật khẩu!");
    }
});
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("regEmail").value;
    const pass = document.getElementById("regPass").value;
    const confirm = document.getElementById("regConfirm").value;

    if (pass !== confirm) {
        alert("Mật khẩu không khớp!");
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPass", pass);

    alert("Đăng ký thành công! Mời đăng nhập");

    showLogin();
});