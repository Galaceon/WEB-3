const element1 = document.querySelector(".element1");
const element2 = document.querySelector(".element2");
const element3 = document.querySelector(".element3");

element1.addEventListener("click", function() {
    this.classList.toggle("flip1")
})

element2.addEventListener("click", function() {
    this.classList.toggle("flip2")
})

element3.addEventListener("click", function() {
    this.classList.toggle("flip3")
})