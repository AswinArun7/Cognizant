document.addEventListener("DOMContentLoaded", function() {
    var animalImages = document.querySelectorAll(".animal-image");

    animalImages.forEach(function(image) {
        image.addEventListener("click", function() {
            this.classList.toggle("green-border");
        });
    });
});    