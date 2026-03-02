let box = document.querySelectorAll(".box");
box.forEach((box) => {
    box.addEventListener("click", () => {
        box.classList.toggle("active");
    });
});