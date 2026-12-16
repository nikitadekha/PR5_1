const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');

const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsMenu = document.querySelector('.cards-menu');
const logo = document.querySelector('.logo');

const restaurantName = document.querySelector('.restaurant-name');
const restaurantRating = document.querySelector('.restaurant-rating');
const restaurantPrice = document.querySelector('.restaurant-price');
const restaurantKitchen = document.querySelector('.restaurant-kitchen');

const inputSearch = document.querySelector('.input-search');

let login = localStorage.getItem('login');

const getData = async function (url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Помилка за адресою ${url}, статус помилки ${response.status}`);
  }

  return await response.json();
};

function clearBorders() {
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';
}

function openModal() {
  clearBorders();
  modalAuth.classList.add('is-open');
  if (window.disableScroll) window.disableScroll();
}

function closeModal() {
  modalAuth.classList.remove('is-open');
  clearBorders();
  if (window.enableScroll) window.enableScroll();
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

  if (!loginValue) loginInput.style.borderColor = 'red';
  if (!passwordValue) passwordInput.style.borderColor = 'red';
  if (!loginValue || !passwordValue) return;

  login = loginValue;
  localStorage.setItem('login', login);
  authorized();
}

function clearLoginBorder() {
  loginInput.style.borderColor = '';
}

function clearPasswordBorder() {
  passwordInput.style.borderColor = '';
}

function clickOutsideModal(event) {
  if (event.target.classList.contains('is-open')) {
    closeModal();
  }
}

function createCardRestaurant({
  image,
  kitchen,
  name,
  price,
  products,
  stars,
  time_of_delivery: timeOfDelivery,
}) {
  const card = document.createElement('a');
  card.className = 'card card-restaurant';
  card.dataset.products = products;
  card.dataset.name = name;
  card.dataset.stars = stars;
  card.dataset.price = price;
  card.dataset.kitchen = kitchen;

  card.insertAdjacentHTML('beforeend', `
    <img src="${image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title">${name}</h3>
        <span class="card-tag tag">${timeOfDelivery} хв</span>
      </div>
      <div class="card-info">
        <div class="rating">${stars}</div>
        <div class="price">від ${price} ₴</div>
        <div class="category">${kitchen}</div>
      </div>
    </div>
  `);

  cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function createCardGood({ description, id, image, name, price }) {
  const card = document.createElement('div');
  card.className = 'card';
  card.id = id;

  card.insertAdjacentHTML('beforeend', `
    <img src="${image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">${name}</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">${description}</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold">${price} ₴</strong>
      </div>
    </div>
  `);

  cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
  event.preventDefault();
  const target = event.target;
  const restaurant = target.closest('.card-restaurant');

  if (restaurant) {
    if (!login) {
      openModal();
      return;
    }

    restaurantName.textContent = restaurant.dataset.name;
    restaurantRating.textContent = restaurant.dataset.stars;
    restaurantPrice.textContent = `від ${restaurant.dataset.price} ₴`;
    restaurantKitchen.textContent = restaurant.dataset.kitchen;

    cardsMenu.textContent = '';
    containerPromo.classList.add('hide');
    restaurants.classList.add('hide');
    menu.classList.remove('hide');

    getData(`./db/${restaurant.dataset.products}`).then(function (data) {
      data.forEach(createCardGood);
    });
  }
}

inputSearch.addEventListener('keypress', function (event) {
  if (event.charCode === 13) {
      const value = event.target.value.trim();

      if (!value) {
        event.target.style.backgroundColor = 'red';
        event.target.value = '';
        setTimeout(function () {
          event.target.style.backgroundColor = '';
        }, 1500);
        return;
      }

    getData('./db/partners.json')
        .then(function (data) {
          const linksProduct = data.map(function (partner) {
            return partner.products;
          });
      cardsMenu.textContent = '';
      
      linksProduct.forEach(function (link) {
        getData(`./db/${link}`)
        .then(function (goodsData) {
          const resultSearch = goodsData.filter(function (item) {
            return item.name.toLowerCase().includes(value.toLowerCase());
          })
        containerPromo.classList.add('hide');
        restaurants.classList.add('hide');
        menu.classList.remove('hide');

        restaurantName.textContent = 'Результат пошуку';
        restaurantRating.textContent = '';
        restaurantPrice.textContent = '';
        restaurantKitchen.textContent = 'різна кухня';
        
        resultSearch.forEach(createCardGood);
        });
      });
    });

    event.target.value = '';
  }
});

buttonAuth.addEventListener('click', openModal);
closeAuth.addEventListener('click', closeModal);
modalAuth.addEventListener('click', clickOutsideModal);
logInForm.addEventListener('submit', logIn);
buttonOut.addEventListener('click', notAuthorized);

loginInput.addEventListener('input', clearLoginBorder);
passwordInput.addEventListener('input', clearPasswordBorder);

cardsRestaurants.addEventListener('click', openGoods);

cardsMenu.addEventListener('click', function (event) {
  if (event.target.closest('.card') && !login) {
    openModal();
  }
});

logo.addEventListener('click', function () {
  containerPromo.classList.remove('hide');
  restaurants.classList.remove('hide');
  menu.classList.add('hide');
});

if (login) {
  authorized();
} else {
  notAuthorized();
}

getData('./db/partners.json').then(function (data) {
  data.forEach(createCardRestaurant);
});
