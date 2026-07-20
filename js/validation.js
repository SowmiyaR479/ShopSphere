function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  let isValid = true;
  const inputs = form.querySelectorAll('input, textarea, select');

  inputs.forEach(input => {
    const parent = input.parentElement;
    let errorMsg = parent.querySelector('.error-message');

    if (!errorMsg) {
      errorMsg = document.createElement('div');
      errorMsg.className = 'error-message text-danger small mt-1';
      parent.appendChild(errorMsg);
    }

    errorMsg.textContent = '';

    if (input.hasAttribute('required') && !input.value.trim()) {
      errorMsg.textContent = 'This field is required';
      input.classList.add('is-invalid');
      isValid = false;
    } 
    else if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        errorMsg.textContent = 'Please enter a valid email address';
        input.classList.add('is-invalid');
        isValid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    } 
    else if (input.name === 'pincode' && input.value) {
      if (!/^\d{6}$/.test(input.value)) {
        errorMsg.textContent = 'Pincode must be 6 digits';
        input.classList.add('is-invalid');
        isValid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    } 
    else {
      input.classList.remove('is-invalid');
    }
  });

  return isValid;
}

document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        if (form.id) validateForm(form.id);
      });
    });
  });
});