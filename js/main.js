const form = document.querySelector('.form');
const status = document.querySelector('.form__status');
const button = form.querySelector('button[type="submit"]');

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle('is-error', isError);
  status.classList.add('is-visible');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  button.disabled = true;
  status.classList.remove('is-visible');

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const data = await res.json();

    if (data.success) {
      form.reset();
      form.hidden = true;
      showStatus('¡Gracias por escribirme! Recibí tu mensaje y te respondo a la brevedad.');
    } else {
      showStatus('No se pudo enviar el mensaje. Probá de nuevo o escribime por mail.', true);
    }
  } catch {
    showStatus('Error de conexión. Probá de nuevo o escribime por mail.', true);
  } finally {
    button.disabled = false;
  }
});