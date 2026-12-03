const form = document.getElementById('sandwich-form');
const sandwich = document.getElementById('sandwich');
const preview = document.getElementById('preview');
const quantityInput = document.getElementById('quantity');
const totalOutput = document.getElementById('total');
const styleButton = document.getElementById('style-btn');

const options = form.querySelectorAll('.option input');

const params = new URLSearchParams(location.search);
if (location.search) {
    for (const option of options) {
        option.checked = params.getAll(option.name).includes(option.value);
    }
    if (params.has('quantity')) {
        quantityInput.value = params.get('quantity');
    }
}

function updateSandwich() {
    for (const option of options) {
        const layer = sandwich.querySelector(`.${option.id}`);
        layer.classList.toggle('hidden', !option.checked);
    }
}

function updateTotal() {
    let price = 0;
    for (const option of options) {
        if (option.checked) {
            price += MENU[option.value].price;
        }
    }
    const quantity = Math.max(1, Math.floor(Number(quantityInput.value)));
    totalOutput.textContent = price * quantity;
}

function update() {
    updateSandwich();
    updateTotal();
}

function setCssStyle(useCss) {
    preview.classList.toggle('css-style', useCss);
    styleButton.textContent = useCss ? 'Switch to illustrated preview' : 'Switch to CSS preview';
}


form.addEventListener('input', update);

styleButton.addEventListener('click', function () {
    const useCss = !preview.classList.contains('css-style');
    setCssStyle(useCss);
});


window.addEventListener('pageshow', update);
update();
