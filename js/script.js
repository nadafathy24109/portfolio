// Back to top
let btn = document.getElementById("topBtn");
window.onscroll = function () {
    if (btn) {
        btn.style.display = window.scrollY > 50 ? "block" : "none";
    }
};
function topFunction() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Dark mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Form validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    if (name === "" || email === "") {
        alert("Please fill all fields!");
        return false;
    }
    return true;
}