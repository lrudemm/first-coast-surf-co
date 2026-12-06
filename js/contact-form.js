// Submit the contact form in the background (Basin AJAX) and show the result on the page
const form = document.querySelector('.contact-form');
const status = document.querySelector('#form-status');
const message = document.querySelector('#message');

if (form && status) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Sending your message...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Submission failed');

      form.reset();
      if (message) message.dispatchEvent(new Event('input'));
      status.className = 'form-status is-success';
      status.textContent =
        'Thanks! Your message was sent. We will reply to the email address you gave us.';
    } catch (error) {
      status.className = 'form-status is-error';
      status.textContent =
        'Sorry, your message could not be sent. Check your connection and try again.';
    } finally {
      button.disabled = false;
    }
  });
}
