document.querySelectorAll('button[data-op]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const op = btn.dataset.op;
    let result;
    try {
      result = { add, subtract, multiply, divide }[op](a, b);
    } catch (e) {
      result = e.message;
    }
    document.getElementById('result').textContent = result;
  });
});
