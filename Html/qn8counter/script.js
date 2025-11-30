document.addEventListener("DOMContentLoaded", function () {
    var inc = document.getElementById("increment");
    var dec = document.getElementById("decrement");

    inc.addEventListener("click", function () {
        var counter = document.getElementById("counter").innerText;
        document.getElementById("counter").innerText = parseInt(counter) + 1;
    });

    dec.addEventListener("click", function () {
        var counter = document.getElementById("counter").innerText;
        document.getElementById("counter").innerText = parseInt(counter) - 1;
    });
});
