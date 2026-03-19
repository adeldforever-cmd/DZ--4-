const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const submitBtn = document.getElementById('submitBtn');
const loginForm = document.getElementById('loginForm');
const registerLink = document.getElementById('registerLink');

const validateEmail = (email) => {
  if (!email.trim()) {
    return { isValid: false, error: 'Email обязателен для заполнения' };
  }

  if (!email.includes('@')) {
    return { isValid: false, error: 'Email должен содержать символ @' };
  }

  const parts = email.split('@');
  if (parts.length !== 2) {
    return { isValid: false, error: 'Некорректный формат email' };
  }

  const [localPart, domain] = parts;


  if (localPart.length < 3) {
    return { isValid: false, error: 'Минимум 3 символа до @' };
  }

  if (!domain.includes('.')) {
    return { isValid: false, error: 'После @ должна быть точка (например, .com)' };
  }

  if (email.length > 50) {
    return { isValid: false, error: 'Email не может быть длиннее 50 символов' };
  }

  return { isValid: true, error: '' };
};

const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, error: 'Пароль обязателен для заполнения' };
  }

  if (password.length < 6) {
    return { isValid: false, error: 'Минимум 6 символов' };
  }

  if (password.length > 20) {
    return { isValid: false, error: 'Максимум 20 символов' };
  }

  const hasDigit = /\d/.test(password);
  if (!hasDigit) {
    return { isValid: false, error: 'Хотя бы одна цифра' };
  }

  const hasLetter = /[a-zA-Z]/.test(password);
  if (!hasLetter) {
    return { isValid: false, error: 'Хотя бы одна латинская буква' };
  }

  return { isValid: true, error: '' };
};

const updateUI = () => {
  const emailResult = validateEmail(emailInput.value);
  if (!emailResult.isValid) {
    emailInput.classList.add('error');
    emailError.textContent = emailResult.error;
  } else {
    emailInput.classList.remove('error');
    emailError.textContent = '';
  }


  const passwordResult = validatePassword(passwordInput.value);
  if (!passwordResult.isValid) {
    passwordInput.classList.add('error');
    passwordError.textContent = passwordResult.error;
  } else {
    passwordInput.classList.remove('error');
    passwordError.textContent = '';
  }


  submitBtn.disabled = !(emailResult.isValid && passwordResult.isValid);
};

const handleSubmit = (e) => {
  e.preventDefault(); 

  const emailResult = validateEmail(emailInput.value);
  const passwordResult = validatePassword(passwordInput.value);

  if (emailResult.isValid && passwordResult.isValid) {
    alert('✅ Успешный вход!');
  }
};


emailInput.addEventListener('input', updateUI);
passwordInput.addEventListener('input', updateUI);

loginForm.addEventListener('submit', handleSubmit);

registerLink.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Переход на страницу регистрации');
});

updateUI();
