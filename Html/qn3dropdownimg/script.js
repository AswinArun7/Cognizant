// document.getElementById("fruit").addEventListener("change", function () {
//     let choice = this.value;
//     let img = document.getElementById("fruitImg");

//     switch (choice) {

//         case "apple":
//             img.src = "apple.jpg";  
//             img.style.display = "block";  // image file path
//             break;

//         case "mango":
//             img.src = "mango.jpg";
//             img.style.display = "block";
//             break;

//         case "banana":
//             img.src = "banana.jpg";
//             img.style.display = "block";
//             break;

//         default:
//             img.src = "";
//             img.style.display = "none";
            
//     }
// });



(function () {

    const dropdown = document.getElementById("fruit");
    const img = document.getElementById("fruitImg");

    // Fruit image files (change to your actual files)
    const appleUrl = "apple.jpg";
    const mangoUrl = "mango.jpg";
    const bananaUrl = "banana.jpg";

    // Hide image at start
    img.style.display = "none";
    caption.textContent = "";

    dropdown.addEventListener("change", function () {
        const val = this.value;

        switch (val) {

            case "apple":
                img.src = appleUrl;
                img.style.display = "block";
                caption.textContent = "Apple";
                break;

            case "mango":
                img.src = mangoUrl;
                img.style.display = "block";
                caption.textContent = "Mango";
                break;

            case "banana":
                img.src = bananaUrl;
                img.style.display = "block";
                caption.textContent = "Banana";
                break;

            default:
                img.src = "";
                img.style.display = "none"; 
                caption.textContent = "";
                 // hide when nothing selected
        }
    });

})();
