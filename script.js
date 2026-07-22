let count = 0;
function addCart() {
    count++;
    document.getElementById("count").innerText = count;
    alert("Product Added to Cart");
}
let search = document.getElementById("search");

search.addEventListener("keyup", function () {
    let value = search.value.toLowerCase();
    let cards = document.querySelectorAll(".card");
    cards.forEach(function (card) {
        let name = card.dataset.name.toLowerCase();
        if (name.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

function filterProduct(category) {

    let cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        if (category == "All") {

            card.style.display = "block";

        } else if (card.dataset.category == category) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}