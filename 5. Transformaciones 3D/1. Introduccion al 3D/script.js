document.querySelectorAll(".box1").forEach( function(elemento) {
    elemento.addEventListener("click", function() {
        this.classList.toggle("clicked")
    })
})
