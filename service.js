document.querySelectorAll('.service-box').forEach(box => {
  box.addEventListener('click', () => {
    alert('You clicked a service box!');
  });
});