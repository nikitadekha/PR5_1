const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');

let login = localStorage.getItem('login');

function clearBorders() {
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';
}

function closeModal() {
  modalAuth.classList.remove('is-open');
  clearBorders();
}

function authorized() {
  buttonAuth.style.display = 'none';
  buttonOut.style.display = 'flex';
  userName.textContent = login;
  userName.style.display = 'inline';
  closeModal();
}

function notAuthorized() {
  login = null;
  localStorage.removeItem('login');
  buttonAuth.style.display = '';
  buttonOut.style.display = 'none';
  userName.textContent = '';
  userName.style.display = 'none';
  logInForm.reset();
}

function logIn(event) {
  event.preventDefault();
  clearBorders();

  const loginValue = loginInput.value.trim();
  const passwordValue = passwordInput.value.trim();

  if (!loginValue) 
    loginInput.style.borderColor = 'red';
  if (!passwordValue) 
    passwordInput.style.borderColor = 'red';
  if (!loginValue || !passwordValue) 
    return;

  login = loginValue;
  localStorage.setItem('login', login);
  authorized();
}

function openModal() {
  modalAuth.classList.add('is-open');
}

function clearLoginBorder() {
  loginInput.style.borderColor = '';
}

function clearPasswordBorder() {
  passwordInput.style.borderColor = '';
}

buttonAuth.addEventListener('click', openModal);
closeAuth.addEventListener('click', closeModal);
logInForm.addEventListener('submit', logIn);
buttonOut.addEventListener('click', notAuthorized);

loginInput.addEventListener('input', clearLoginBorder);
passwordInput.addEventListener('input', clearPasswordBorder);

if (login) {
  authorized();
} else {
  notAuthorized();
}