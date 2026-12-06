// Submit the contact form in the background (Basin AJAX) and show the result on the page
const form = document.querySelector('.contact-form');
const formStatus = document.querySelector('#form-status');
const messageField = document.querySelector('#message');

if (form && formStatus) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    formStatus.className = 'form-status';
    formStatus.textContent = 'Sending your message...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Submission failed');

      form.reset();
      if (messageField) messageField.dispatchEvent(new Event('input'));
      formStatus.className = 'form-status is-success';
      formStatus.textContent =
        'Thanks! Your message was sent. We will reply to the email address you gave us.';
    } catch (error) {
      formStatus.className = 'form-status is-error';
      formStatus.textContent =
        'Sorry, your message could not be sent. Check your connection and try again.';
    } finally {
      button.disabled = false;
    }
  });
}
