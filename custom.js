
window.addEventListener("load", () => {
    const blogContainer = document.querySelector("#grid-row");

    if (blogContainer) {
        const cards = blogContainer.children;

        if (cards.length >= 2) {
            blogContainer.insertBefore(cards[1], cards[0]);
        }
    }
});

window.addEventListener("load", () => {

    const categories = ["All","Travel","Food","Lifestyle"];

    const filter = document.createElement("select");
    filter.id = "blogFilter";

    categories.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        filter.appendChild(option);
    });

    const container = document.querySelector("#filter");

    container.prepend(filter);

    filter.addEventListener("change", function() {

        const selected = this.value;
        const cards = document.querySelectorAll(".post-card");

        cards.forEach(card => {

            const category =
                card.dataset.category;
console.log(card,"dataswt")
            if (
                selected === "All" ||
                category === selected
            ) {
                card.style.display="block";
            }
            else {
                card.style.display="none";
            }

        });

    });

});