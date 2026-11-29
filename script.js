const form = document.getElementById('sandwich-form');
const sandwich = document.getElementById('sandwich');
const preview = document.getElementById('preview');
const quantityInput = document.getElementById('quantity');
const totalOutput = document.getElementById('total');
const styleButton = document.getElementById('style-btn');

// Each option's id matches the class of its layer in the preview.
const options = form.querySelectorAll('.option input');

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
            price += Number(option.value);
        }
    }
    // An empty or invalid quantity counts as 1.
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

// Remember the chosen preview style. Storage can be blocked, so failing is fine.
function loadCssStyle() {
    try {
        return localStorage.getItem('previewStyle') === 'css';
    } catch {
        return false;
    }
}

function saveCssStyle(useCss) {
    try {
        localStorage.setItem('previewStyle', useCss ? 'css' : 'illustrated');
    } catch {
        // The choice just won't survive a reload.
    }
}

form.addEventListener('input', update);

styleButton.addEventListener('click', function () {
    const useCss = !preview.classList.contains('css-style');
    setCssStyle(useCss);
    saveCssStyle(useCss);
});

form.addEventListener('submit', function (event) {
    // Stay on the page so the selection isn't lost.
    event.preventDefault();

    // Restart the stacking animation.
    sandwich.classList.remove('built');
    void sandwich.offsetWidth;
    sandwich.classList.add('built');

    preview.scrollIntoView({ block: 'nearest' });
});

// Browsers can restore form values on reload or back, so sync with them.
window.addEventListener('pageshow', update);
setCssStyle(loadCssStyle());
update();
