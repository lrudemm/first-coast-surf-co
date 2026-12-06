// Submit the contact form in the background (Basin AJAX) and show the result in a dialog
const form = document.querySelector('.contact-form');
const dialog = document.querySelector('#form-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogMessage = document.querySelector('#dialog-message');
const messageField = document.querySelector('#message');
const closeButton = document.querySelector('.dialog-close');

if (form && dialog && dialogTitle && dialogMessage) {
  const showDialog = (type, title, text) => {
    dialog.className = `form-dialog is-${type}`;
    dialogTitle.textContent = title;
    dialogMessage.textContent = text;
    dialog.showModal();
  };

  if (closeButton) {
    closeButton.addEventListener('click', () => dialog.close());
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Submission failed');

      form.reset();
      if (messageField) messageField.dispatchEvent(new Event('input'));
      showDialog(
        'success',
        'Message sent',
        'Thanks! We will reply to the email address you gave us.'
      );
    } catch (error) {
      showDialog(
        'error',
        'Message not sent',
        'Sorry, your message could not be sent. Check your connection and try again.'
      );
    } finally {
      button.disabled = false;
    }
  });
}
