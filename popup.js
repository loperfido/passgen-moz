const passwordDisplay = document.getElementById('passwordDisplay');
const lengthInput = document.getElementById('length');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const feedback = document.getElementById('feedback');

// Funzione per generare password
function generatePassword() {
  const length = parseInt(lengthInput.value);
  
  let charset = '';
  if (uppercaseCheckbox.checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lowercaseCheckbox.checked) charset += 'abcdefghijklmnopqrstuvwxyz';
  if (numbersCheckbox.checked) charset += '0123456789';
  if (symbolsCheckbox.checked) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (charset === '') {
    feedback.textContent = 'Seleziona almeno un tipo di carattere!';
    feedback.style.color = '#f44336';
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }

  passwordDisplay.textContent = password;
  feedback.textContent = '';
}

// Funzione per copiare negli appunti
function copyToClipboard() {
  const password = passwordDisplay.textContent;
  
  if (password === 'Clicca per generare') {
    feedback.textContent = 'Genera prima una password!';
    feedback.style.color = '#f44336';
    return;
  }

  navigator.clipboard.writeText(password).then(() => {
    feedback.textContent = '✓ Copiato negli appunti!';
    feedback.style.color = '#4CAF50';
    setTimeout(() => {
      feedback.textContent = '';
    }, 2000);
  }).catch(() => {
    feedback.textContent = 'Errore nella copia';
    feedback.style.color = '#f44336';
  });
}

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Genera password al caricamento
generatePassword();
