document.addEventListener('DOMContentLoaded', () => {
  const menuItems = document.querySelectorAll('.menu-item');
  const textoContent = document.querySelectorAll('.texto-contenido');

  menuItems.forEach((item, i) => {
    item.addEventListener('click', (e) => {
        e.preventDefault(); // evita que el enlace recargue la página

        if(item.classList.contains('activo')) {
            item.classList.remove('activo');
            textoContent[i+1].classList.remove('activo');
            textoContent[0].classList.add('activo');
            return;
        }else{
            textoContent[0].classList.remove('activo');
            menuItems.forEach((item,i) => {
                item.classList.remove('activo');
                textoContent[i + 1].classList.remove('activo');
            });
        }
        
        item.classList.add('activo');
        textoContent[i + 1].classList.add('activo');
    });
  });
});