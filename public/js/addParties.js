const add = document.querySelector('.container1');

add.addEventListener('click', async (e) => {
  if (e.target.innerHTML === 'В избранное') {
    const closestParent = e.target.closest('.addBtn');
    const { id } = closestParent;

    const response = await fetch('/add', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify({
        id,
      }),
    });

    const result = await response.json();
  }

  if (e.target.innerHTML === 'Показать вечеринку') {
    const closestParent = e.target.closest('.viewParty');
    const { id } = closestParent;
    window.location = `/party/${id}`;
  }

  const result = response.json();
});
