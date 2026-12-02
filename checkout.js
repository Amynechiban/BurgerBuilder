const params = new URLSearchParams(location.search);
const bread = params.get('bread');
const meat = params.get('meat');
const extras = params.getAll('extras');

const list = document.getElementById('items');
let price = 0;

function addItem (id) {
    if(!Object.hasOwn(MENU, id)) return;
    let li = document.createElement('li');
    li.textContent = MENU[id].name + ': ' + MENU[id].price + " MAD";
    list.append(li);
    price += MENU[id].price;

}
addItem(meat);
addItem(bread);
for (const extra of extras) {
    addItem(extra);
}
let quantity = Math.floor(Number(params.get('quantity')));
if (isNaN(quantity) || quantity < 1) {
    quantity = 1;
}
document.getElementById('qty').textContent = quantity;
document.getElementById('total').textContent = price * quantity;

const checkoutForm = document.getElementById('checkout-form');
const hasOrder = Object.hasOwn(MENU, bread) && Object.hasOwn(MENU, meat);

document.querySelector('.empty').classList.toggle('hidden', hasOrder);
document.getElementById('summary').classList.toggle('hidden', !hasOrder);
checkoutForm.classList.toggle('hidden', !hasOrder);

checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    checkoutForm.classList.add('hidden');
    document.getElementById('thanks').classList.remove('hidden');
});