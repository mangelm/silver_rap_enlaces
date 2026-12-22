document.querySelectorAll('[data-pending]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const hint = document.querySelector('.hint');
    hint.textContent = 'PRONTO COMPARTIREMOS ESTE ENLACE';
    window.setTimeout(() => { hint.textContent = 'TRES RUTAS. UNA MISMA MANADA.'; }, 2200);
  });
});
