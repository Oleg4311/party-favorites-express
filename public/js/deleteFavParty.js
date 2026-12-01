const list = document.querySelector('#firstDiv');

list.addEventListener('click', async (event) => {
  const button = event.target.closest('.removeBtn');
  if (!button) return;
  const card = button.closest('.party');
  const response = await fetch('/delete', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: card.dataset.id }),
  });
  if (response.ok) card.remove();
});
