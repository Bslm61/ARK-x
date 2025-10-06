document.addEventListener("DOMContentLoaded", () => {
    const addToCartButton = document.getElementById("addToCartButton");

    addToCartButton.addEventListener("click", () => {
        addToCartButton.querySelector("span").textContent = "Added!";
        setTimeout(() => {
            addToCartButton.querySelector("span").textContent = "Add to Cart";
        }, 1500);
        console.log("Produit ajouté au panier 🛒");
    });
});

