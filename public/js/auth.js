async function submitForm(form, url) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });
  if (response.ok) window.location.href = '/';
  else alert((await response.json()).error);
}

const { signUpForm, signInForm } = document.forms;

signUpForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  submitForm(signUpForm, '/signup');
});

signInForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  submitForm(signInForm, '/signin');
});
