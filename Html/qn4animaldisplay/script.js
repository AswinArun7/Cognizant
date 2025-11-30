(function () {

    const puppyBtn = document.getElementById("puppyBtn");
    const kittenBtn = document.getElementById("kittenBtn");

    const img = document.getElementById("animal-image");
    const fact = document.getElementById("animal-fact");

    const puppyUrl = "puppy.jpg";
    const kittenUrl = "kitten.jpg";

    puppyBtn.addEventListener("click", function () {
        img.src = puppyUrl;
        img.style.display = "block";
        fact.textContent = "Puppies sleep around 18–20 hours per day!";
    });

    kittenBtn.addEventListener("click", function () {
        img.src = kittenUrl;
        img.style.display = "block";
        fact.textContent = "Kittens begin to purr when they are just a few days old!";
    });
})();

