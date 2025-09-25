let btnOpen = document.querySelector(".open");
let btnClose = document.querySelector(".close");
let navbar = document.querySelector(".navbar");

btnOpen.addEventListener("click", function() {
    navbar.classList.remove("hide");
    btnOpen.classList.add("hide");
    btnClose.classList.remove("hide");
});

btnClose.addEventListener("click", function() {
    navbar.classList.add("hide");
    btnClose.classList.add("hide");
    btnOpen.classList.remove("hide");
});
