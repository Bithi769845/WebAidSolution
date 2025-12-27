// Search toggle
const search = document.getElementById("searchIcon");
const input = document.getElementById("inputfield");
const xmark = document.getElementById("cross");

search.addEventListener("click", () => {
    input.classList.add("show"); 
});

xmark.addEventListener("click", () => {
    input.classList.remove("show"); 
});

// Scroll effect for header
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) { 
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
