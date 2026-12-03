const MENU = {
    classic: { name: 'Classic bread', price: 5 },
    sesame: { name: 'Sesame bread', price: 7 },
    beef: { name: 'Beef', price: 20 },
    chicken: { name: 'Chicken', price: 20 },
    cheese: { name: 'Cheese', price: 5 },
    mustard: { name: 'Mustard', price: 5 },
    ketchup: { name: 'Ketchup', price: 5 },
    lettuce: { name: 'Lettuce', price: 5 },
    tomato: { name: 'Tomato', price: 5 },
    onion: { name: 'Onion', price: 5 },
    "magical-sauce": { name: 'Magical sauce', price: 5 },

};

const COMBOS = [
    { name: 'The Classic', bread: 'classic', meat: 'beef', extras: ['cheese', 'lettuce', 'tomato'] },
    { name: 'Chicken Deluxe', bread: 'sesame', meat: 'chicken', extras: ['cheese', 'lettuce', 'magical-sauce'] },
    { name: "Ahmed's Special", bread: 'sesame', meat: 'beef', extras: ['cheese', 'lettuce', 'tomato', 'onion', 'magical-sauce', 'mustard', 'ketchup'] },
];

function priceOf(bread, meat, extras){
    let total = MENU[bread].price + MENU[meat].price;
    for(const extra of extras){
        total += MENU[extra].price;
    }
    return total;
}