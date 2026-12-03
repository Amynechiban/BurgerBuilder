const cards = document.getElementById("combos");


for (const combo of COMBOS){
    let choices = "bread="+combo.bread+"&meat="+combo.meat;
    let ingredients = MENU[combo.bread].name+', '+ MENU[combo.meat].name;
    for (const extra of combo.extras){
        choices += "&extras="+extra;
        ingredients += ', '+MENU[extra].name;
    }
    choices += "&quantity=1";

    let card = document.createElement("section");

    let title = document.createElement("h1");
    title.textContent = combo.name;
    card.appendChild(title);

    let ingr = document.createElement("div");
    ingr.textContent = ingredients;
    card.appendChild(ingr);

    let price = document.createElement("p");
    price.textContent = priceOf(combo.bread,combo.meat, combo.extras) + " MAD"
    card.appendChild(price);

    let orderButton = document.createElement("button");
    orderButton.textContent = "Order now";
    card.appendChild(orderButton);
    orderButton.addEventListener("click", () => {
        window.location.href = 'checkout.html?' + choices;
    })

    let customButton = document.createElement("button");
    customButton.textContent = "Customize";
    card.appendChild(customButton);
    customButton.addEventListener("click", () => {
        window.location.href = 'builder.html?' + choices;
    })

    cards.appendChild(card);

}
