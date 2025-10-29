// Alterna o menu ao clicar no ícone
document.getElementById('menu-icon').addEventListener('click', function () {
  const menu = document.querySelector('.menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const bars = document.querySelectorAll('.bar');

  // Alterna a visibilidade do menu principal
  menu.classList.toggle('active');
  menuToggle.classList.toggle('active');

  // Animação do ícone de hambúrguer
  bars[0].classList.toggle('change-top');
  bars[1].classList.toggle('change-middle');
  bars[2].classList.toggle('change-bottom');
});

// Alterna o mini-menu ao clicar
function toggleMiniMenu() {
  const menu = document.getElementById('mini-menu');
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// Fecha o menu ao clicar fora dele
document.addEventListener('click', function (event) {
  const menu = document.getElementById('mini-menu');
  const container = document.getElementById('mini-menu-container');

  if (menu && container && !container.contains(event.target)) {
      menu.style.display = 'none';
  }
});

// Adiciona funcionalidade de exibição do modal
document.querySelector('.modal').addEventListener('show.bs.modal', function () {
  console.log('Modal exibido!');
});
$('.navBar li a').click(function() {
  $('#menu-toggle').trigger('click'); 
});