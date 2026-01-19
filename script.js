document.addEventListener('DOMContentLoaded', function () {
    const snowflakesContainer = document.querySelector('.snowflakes');
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('span');
        snowflake.textContent = '❄';
        snowflake.style.position = 'absolute';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        snowflake.style.opacity = Math.random() * 0.5 + 0.2;
        snowflake.style.color = '#8a2be2';
        const duration = (Math.random() * 5 + 5) + 's';
        snowflake.style.animation = `fall ${duration} linear infinite`;
        snowflakesContainer.appendChild(snowflake);
    }
});

document.getElementById('toggleMenu').addEventListener('click', function () {
    const header = document.querySelector('header');
    const main = document.querySelector('main');
    const button = document.getElementById('toggleMenu');
    header.classList.toggle('collapsed');
    if (header.classList.contains('collapsed')) {
        main.style.paddingLeft = '20px';
        button.style.left = '10px';
    } else {
        main.style.paddingLeft = '220px';
        button.style.left = '190px';
    }
});