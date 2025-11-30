const box = document.getElementById('color-box');
const redButton = document.getElementById('red-button');
const greenButton = document.getElementById('green-button');
const blueButton = document.getElementById('blue-button');

redButton.addEventListener('click', () => {
    box.style.backgroundColor = 'red';
});

greenButton.addEventListener('click', () => {
    box.style.backgroundColor = 'green';
});

blueButton.addEventListener('click', () => {
    box.style.backgroundColor = 'blue';
});
