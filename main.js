let input = document.querySelector('#secondi');
let timer = document.querySelector('#timer');
let btnAvvia = document.querySelector('#avvia');
let btnPausa = document.querySelector('#pausa');
let btnAzzera = document.querySelector('#azzera');

let secondiRimasti = 0;
let intervallo = null;

btnAvvia.addEventListener('click', function () {
    if (intervallo !== null) {
        return;
    }
    if (secondiRimasti === 0) {
        secondiRimasti = Number(input.value);
    }
    timer.textContent = secondiRimasti;
    intervallo = setInterval(function () {
        secondiRimasti--;
        timer.textContent = secondiRimasti;
        if (secondiRimasti <= 0) {
            clearInterval(intervallo);
            intervallo = null;
            secondiRimasti = 0;
        }
    }, 1000);
});

btnPausa.addEventListener('click', function () {
    clearInterval(intervallo);
    intervallo = null;
});

btnAzzera.addEventListener('click', function () {
    clearInterval(intervallo);
    intervallo = null;
    secondiRimasti = 0;
    input.value = '';
    timer.textContent = 0;
});
