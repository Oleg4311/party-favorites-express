document.querySelector('.container1').addEventListener('click', async (event) => {
  const button = event.target.closest('.addBtn');
  if (!button) return;
  const response = await fetch('/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: button.dataset.id }),
  });
  if (response.status === 401) {
    window.location.href = '/signin';
    return;
  }
  if (response.ok) {
    button.textContent = 'В избранном';
    button.disabled = true;
  }
});
