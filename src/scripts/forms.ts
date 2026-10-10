// Front-end only form handling for the MVP (newsletter + contact).
// Nothing is sent anywhere yet — connect a provider before launch.

const messageFor = (input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
  const label = input.dataset.label ?? 'This field';
  if (input.validity.valueMissing) return `${label} is required.`;
  if (input.validity.typeMismatch) return 'Enter an email address like name@example.com.';
  return input.validationMessage;
};

export function enhanceForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-enhanced-form]').forEach((form) => {
    if (form.dataset.ready) return;
    form.dataset.ready = 'true';
    form.noValidate = true;
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const fields = [...form.querySelectorAll<HTMLInputElement>('input, textarea, select')].filter(
      (f) => f.type !== 'submit',
    );

    const validate = (field: HTMLInputElement) => {
      const error = form.querySelector<HTMLElement>(`#${field.id}-error`);
      const valid = field.checkValidity();
      field.setAttribute('aria-invalid', String(!valid));
      if (error) error.textContent = valid ? '' : messageFor(field);
      return valid;
    };

    // Re-check flagged fields while typing (not on blur) so errors clear before the
    // user reaches the submit button, avoiding a layout shift mid-click.
    fields.forEach((field) =>
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validate(field);
      }),
    );

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = fields.filter((f) => !validate(f));
      if (invalid.length) {
        invalid[0].focus();
        if (status) status.textContent = '';
        return;
      }
      form.reset();
      fields.forEach((f) => f.removeAttribute('aria-invalid'));
      if (status) status.textContent = form.dataset.success ?? 'Thank you.';
    });
  });
}
