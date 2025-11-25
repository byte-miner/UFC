document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('ticketForm');
  const nameInput = document.getElementById('name');
  const surnameInput = document.getElementById('surname');
  const phoneInput = document.getElementById('phone');
  const emailInput = document.getElementById('email');
  const eventSelect = document.getElementById('event');
  const quantityInput = document.getElementById('quantity');
  const extrasCheckboxes = document.querySelectorAll('input[name="extras"]');
  const totalAmount = document.getElementById('totalAmount');

  // Event prices
  const eventPrices = {
    '300': 999,
    '301': 799,
    'night': 499
  };

  // Calculate total
  function calculateTotal() {
    const eventPrice = eventPrices[eventSelect.value];
    const quantity = parseInt(quantityInput.value);
    let extras = 0;

    extrasCheckboxes.forEach(checkbox => {
      if (checkbox.checked) {
        extras += parseInt(checkbox.dataset.price);
      }
    });

    const total = (eventPrice * quantity) + (extras * quantity);
    totalAmount.textContent = `$${total}`;
  }

  // Validation functions
  function validateName(name) {
    return /^[A-Za-z]{1,15}$/.test(name);
  }

  function validateSurname(surname) {
    return /^[A-Za-z]{1,40}$/.test(surname);
  }

  function validatePhone(phone) {
    return /^\d{9}$/.test(phone);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Input event listeners
  nameInput.addEventListener('input', () => {
    const errorElement = document.getElementById('nameError');
    if (!validateName(nameInput.value)) {
      errorElement.textContent = 'Name must contain only letters (max 15 characters)';
    } else {
      errorElement.textContent = '';
    }
  });

  surnameInput.addEventListener('input', () => {
    const errorElement = document.getElementById('surnameError');
    if (!validateSurname(surnameInput.value)) {
      errorElement.textContent = 'Surname must contain only letters (max 40 characters)';
    } else {
      errorElement.textContent = '';
    }
  });

  phoneInput.addEventListener('input', () => {
    const errorElement = document.getElementById('phoneError');
    if (!validatePhone(phoneInput.value)) {
      errorElement.textContent = 'Phone must contain exactly 9 digits';
    } else {
      errorElement.textContent = '';
    }
  });

  emailInput.addEventListener('input', () => {
    const errorElement = document.getElementById('emailError');
    if (!validateEmail(emailInput.value)) {
      errorElement.textContent = 'Please enter a valid email address';
    } else {
      errorElement.textContent = '';
    }
  });

  // Add event listeners for price calculation
  [eventSelect, quantityInput, ...extrasCheckboxes].forEach(element => {
    element.addEventListener('change', calculateTotal);
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const isValid = validateName(nameInput.value) &&
                   validateSurname(surnameInput.value) &&
                   validatePhone(phoneInput.value) &&
                   validateEmail(emailInput.value);

    if (!isValid) {
      alert('Please check all fields are correctly filled');
      return;
    }

    // Check terms acceptance
    if (!document.getElementById('terms').checked) {
      document.getElementById('termsError').textContent = 'You must accept the terms and conditions';
      return;
    }

    // If all validations pass, show success message
    alert('Ticket purchase successful! Check your email for confirmation.');
    form.reset();
    calculateTotal();
  });

  // Initialize total calculation
  calculateTotal();

});