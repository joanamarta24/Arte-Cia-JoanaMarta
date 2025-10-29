// Controle do menu de hambúrguer
document.getElementById('menu-icon').addEventListener('click', function () {
    const menu = document.getElementById('menu');
    const bars = document.querySelectorAll('.bar');

    // Alterna a visibilidade do menu
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';

    // Animação das barras do ícone de hambúrguer
    bars[0].classList.toggle('change-top');
    bars[1].classList.toggle('change-middle');
    bars[2].classList.toggle('change-bottom');
});

// Alternar menu em dispositivos móveis
function toggleMiniMenu() {
    const menu = document.getElementById('mini-menu');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// Fechar o menu ao clicar fora dele
document.addEventListener('click', function (event) {
    const menu = document.getElementById('mini-menu');
    const container = document.getElementById('mini-menu-container');

    if (!container.contains(event.target)) {
        menu.style.display = 'none';
    }
});

// Alternar classe 'active' no menu principal
function toggleMenu() {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('active');
}

// Controle do menu ao clicar no botão
const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu-button');

menuButton.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// Exibir log ao abrir modal
document.querySelector('.modal').addEventListener('show.bs.modal', function () {
    console.log('Modal exibido!');
});
$('.navBar li a').click(function() {
  $('#menu-toggle').trigger('click'); 
});