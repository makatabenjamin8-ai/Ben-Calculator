'use strict'

const allButtonsCont = document.querySelector('.keys');
const calcDisplay = document.querySelector('.display');

console.log(allButtonsCont);


allButtonsCont.addEventListener('click', (e) => {

    if (!e.target.classList.contains('key')) return

    if (e.target.classList.contains('action')) {

        if (e.target.textContent.toLowerCase() === 'ac') {
            calcDisplay.value = '';
            return;
        }

        if (e.target.textContent.toLowerCase() === 'del') {
            calcDisplay.value = calcDisplay.value.slice(0, -1);
            return;
        }
    }

    if (e.target.classList.contains('equals')) {
        let sanitizeVal = calcDisplay.value;

        if (sanitizeVal.includes('x')) {
            sanitizeVal = sanitizeVal.replaceAll('x', '*');
        } else if (sanitizeVal.includes('÷')) {
            sanitizeVal = sanitizeVal.replaceAll('÷', '/');
        }

        if (sanitizeVal.includes('%')) {
            sanitizeVal = sanitizeVal.replaceAll('%', '/100');
        }

        calcDisplay.value = eval(sanitizeVal);
        return;
    }




    if (calcDisplay.value.startsWith('0')) {
        calcDisplay.value = calcDisplay.value.slice(1);
    }

    calcDisplay.value += e.target.textContent;
});
