document.getElementById('menu-icon').addEventListener('click', function() {
    const menu = document.getElementById('menu');
    const bars = document.querySelectorAll('.bar');
    
    // Alterna o menu visível
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
  
    // Animação do ícone de hambúrguer
    bars[0].classList.toggle('change-top');
    bars[1].classList.toggle('change-middle');
    bars[2].classList.toggle('change-bottom');
  });
  function toggleMiniMenu() {
    const menu = document.getElementById('mini-menu');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
  }
  
  // Fechar o menu ao clicar fora
  document.addEventListener('click', function(event) {
    const menu = document.getElementById('mini-menu');
    const container = document.getElementById('mini-menu-container');
  
    if (!container.contains(event.target)) {
      menu.style.display = 'none';
    }
  });
  function toggleMenu() {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('active');
    
  }
  const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu-button'); // Assuming your button has this class

menuButton.addEventListener('click', () => {
  menu.classList.toggle('active');
});
document.querySelector('.modal').addEventListener('show.bs.modal', function () {
  console.log('Modal exibido!');
});
$('.navBar li a').click(function() {
  $('#menu-toggle').trigger('click'); 
});

    