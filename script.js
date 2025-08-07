// DOM Elements
const cardholderInput = document.getElementById('cardholder-name');
const cardNumberInput = document.getElementById('card-number');
const expMonthInput = document.getElementById('exp-month');
const expYearInput = document.getElementById('exp-year');
const cvcInput = document.getElementById('cvc');

const cardHolderDisplay = document.querySelector('.card-holder');
const cardNumberDisplay = document.querySelector('.card-number');
const cardExpiryDisplay = document.querySelector('.card-expiry');
const cardCvcDisplay = document.querySelector('.card-cvc');

const form = document.getElementById('card-form');
const thankYouSection = document.querySelector('.thank-you');
const continueBtn = document.querySelector('.continue-btn');

// Live updates
cardholderInput.addEventListener('input', () => {
  const upperName = cardholderInput.value.toUpperCase();
  cardholderInput.value = upperName;
  cardHolderDisplay.textContent = upperName || 'JANE APPLESEED'; 
});


cardNumberInput.addEventListener('input', () => {
  const input = cardNumberInput.value.replace(/\D/g, '').substring(0, 16);
  const formatted = input.replace(/(.{4})/g, '$1 ').trim();
  cardNumberInput.value = formatted;
  cardNumberDisplay.textContent = formatted || '0000 0000 0000 0000';
});

function updateExpiry() {
  const month = expMonthInput.value.padStart(2, '0').substring(0, 2);
  const year = expYearInput.value.padStart(2, '0').substring(0, 2);
  cardExpiryDisplay.textContent = (month || '00') + '/' + (year || '00');
}
expMonthInput.addEventListener('input', updateExpiry);
expYearInput.addEventListener('input', updateExpiry);

cvcInput.addEventListener('input', () => {
  let digits = cvcInput.value.replace(/\D/g, '').substring(0, 3);
  cvcInput.value = digits;
  cardCvcDisplay.textContent = digits || '000';
});

// Show error
function showError(input, message) {
  const error = document.createElement('span');
  error.classList.add('error');
  error.textContent = message;
  input.classList.add('invalid');
  input.parentElement.appendChild(error);
}

// Clear errors
function clearErrors() {
  document.querySelectorAll('.error').forEach(el => el.remove());
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  document.querySelectorAll('.valid').forEach(el => el.classList.remove('valid'));
}

// Validate form
form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  let isValid = true;

  if (!/^[A-Za-z\s]+$/.test(cardholderInput.value.trim())) {
    showError(cardholderInput, "Name must contain only letters");
    isValid = false;
  } else {
    cardholderInput.classList.add('valid');
  }

  const rawCard = cardNumberInput.value.replace(/\s/g, '');
  if (!/^\d{16}$/.test(rawCard)) {
    showError(cardNumberInput, "Card number must be 16 digits");
    isValid = false;
  } else {
    cardNumberInput.classList.add('valid');
  }

  const month = expMonthInput.value.trim();
  if (!/^\d{2}$/.test(month) || +month < 1 || +month > 12) {
    showError(expMonthInput, "Invalid month");
    isValid = false;
  } else {
    expMonthInput.classList.add('valid');
  }

  const year = expYearInput.value.trim();
  if (!/^\d{2}$/.test(year)) {
    showError(expYearInput, "Invalid year");
    isValid = false;
  } else {
    expYearInput.classList.add('valid');
  }

  const cvc = cvcInput.value.trim();
  if (!/^\d{3}$/.test(cvc)) {
    showError(cvcInput, "CVC must be 3 digits");
    isValid = false;
  } else {
    cvcInput.classList.add('valid');
  }

  if (isValid) {
    form.style.opacity = '0';
    setTimeout(() => {
      form.style.display = 'none';
      thankYouSection.style.display = 'flex';
      setTimeout(() => (thankYouSection.style.opacity = '1'), 50);
    }, 300);
  }
});

// Reset on Continue
continueBtn.addEventListener('click', () => {
  // Reset form and inputs
  form.reset();
  clearErrors();
  document.querySelectorAll('input').forEach(el => el.classList.remove('valid'));

  // Reset card display
  cardHolderDisplay.textContent = 'JANE APPLESEED';
  cardNumberDisplay.textContent = '0000 0000 0000 0000';
  cardExpiryDisplay.textContent = '00/00';
  cardCvcDisplay.textContent = '000';

  // Switch views
  thankYouSection.style.opacity = '0';
  setTimeout(() => {
    thankYouSection.style.display = 'none';
    form.style.display = 'flex';
    setTimeout(() => (form.style.opacity = '1'), 50);
  }, 300);
});
