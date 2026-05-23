document.querySelectorAll('.quantity button').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.parentElement.querySelector('input');
    let value = parseInt(input.value);
    if (btn.textContent === '+') {
      input.value = value + 1;
    } else if (btn.textContent === '-' && value > 1) {
      input.value = value - 1;
    }
  });
});


