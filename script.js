const form = document.getElementById('burger-form');
const burger = document.getElementById('burger');
const preview = document.getElementById('preview');
const quantityInput = document.getElementById('quantity');
const totalOutput = document.getElementById('total');

// Each option's id matches the class of its layer in the preview.
const options = form.querySelectorAll('.option input');

function updateBurger() {
    for (const option of options) {
        const layer = burger.querySelector(`.${option.id}`);
        layer.classList.toggle('hidden', !option.checked);
    }
}

function updateTotal() {
    let price = 0;
    for (const option of options) {
        if (option.checked) {
            price += Number(option.value);
        }
    }
    // An empty or invalid quantity counts as 1.
    const quantity = Math.max(1, Math.floor(Number(quantityInput.value)));
    totalOutput.textContent = price * quantity;
}

function update() {
    updateBurger();
    updateTotal();
}

form.addEventListener('input', update);

form.addEventListener('submit', function (event) {
    // Stay on the page so the selection isn't lost.
    event.preventDefault();

    // Restart the stacking animation.
    burger.classList.remove('built');
    void burger.offsetWidth;
    burger.classList.add('built');

    preview.scrollIntoView({ block: 'nearest' });
});

// Browsers can restore form values on reload or back, so sync with them.
window.addEventListener('pageshow', update);
update();
