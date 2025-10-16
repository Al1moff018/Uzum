const loadProducts = async () => {
  const url = 'products.json';
  const productsContainer = document.querySelector('.products-grid');
  
  try {
    const response = await fetch(url);
    const data = await response.json();

    data.forEach((item) => {
      productsContainer.innerHTML += `
        <div class="product-card">
          <div class="product-card__header">
            <div class="product-image">
              <img src="img/t_product_540_high.jpg.png" alt="product">
            </div>
            <button class="favorite-button">
              <img class="favorite-icon" src="img/icon/SVG.svg" alt="heart">
            </button>
            <span class="product-badge">Eksklyuziv</span>
          </div>
          <div class="product-card__body">
            <div class="product-info">
              <p class="product-name">Kungaboqar yog'i Oila tanlovi, tozalangan va xidsizlantirilgan, 90…</p>
              <div class="product-rating">
                <img src="img/icon/Vector.svg" alt="star">
                <span class="rating-text">4.9 (4092 sharh)</span>
              </div>
              <b class="product-installment">1 560 so'm/oyiga</b>
            </div>
            <div class="product-card__footer">
              <div class="product-pricing">
                <span class="old-price">15 000 so'm</span>
                <b class="current-price">13 000 so'm</b>
              </div>
              <button class="cart-button">
                <img class="cart-icon" src="img/icon/SVG (1).svg" alt="shop">
              </button>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.error('Mahsulotlarni yuklashda xatolik:', error);
  }
};

loadProducts();

// MODAL FUNCTIONS
const openModal = document.getElementById('openModal');
const modal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');

openModal.addEventListener('click', (e) => {
  e.preventDefault();
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// SWIPER JS
const bannerSwiper = new Swiper('.banner-slider', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
  },
  loop: true,
  autoplay: {
    delay: 5000,
  },
});

// LANGUAGE SELECTOR
const languageSelector = document.getElementById('langSelect');
const languageText = languageSelector.querySelector('.language-text');
const languageOptions = languageSelector.querySelectorAll('.language-options div');

languageSelector.querySelector('.language-current').addEventListener('click', (e) => {
  e.stopPropagation();
  languageSelector.classList.toggle('active');
});

languageOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const currentLanguage = languageText.textContent;
    languageText.textContent = option.textContent;

    languageOptions.forEach((opt) => (opt.style.display = 'block'));
    option.style.display = 'none';

    languageSelector.classList.remove('active');
  });
});

window.addEventListener('click', () => languageSelector.classList.remove('active'));

// FAVORITE BUTTON FUNCTIONALITY
document.addEventListener('click', (e) => {
  if (e.target.closest('.favorite-button')) {
    const favoriteButton = e.target.closest('.favorite-button');
    const favoriteIcon = favoriteButton.querySelector('.favorite-icon');
    
    // Toggle favorite state
    favoriteButton.classList.toggle('active');
    
    // Change icon color or style based on state
    if (favoriteButton.classList.contains('active')) {
      favoriteIcon.style.filter = 'brightness(0) saturate(100%) invert(25%) sepia(100%) saturate(5000%) hue-rotate(270deg) brightness(90%) contrast(100%)';
    } else {
      favoriteIcon.style.filter = 'none';
    }
    
    console.log('Mahsulot saralanganlarga qo\'shildi/olib tashlandi');
  }
});

// ADD TO CART FUNCTIONALITY
document.addEventListener('click', (e) => {
  if (e.target.closest('.cart-button')) {
    const cartButton = e.target.closest('.cart-button');
    
    // Add animation or feedback
    cartButton.style.transform = 'scale(0.9)';
    setTimeout(() => {
      cartButton.style.transform = 'scale(1)';
    }, 150);
    
    console.log('Mahsulot savatga qo\'shildi');
  }
});

// EMPTY CART/BASKET BUTTON FUNCTIONALITY
document.addEventListener('click', (e) => {
  if (e.target.closest('.favorites-empty__button') || e.target.closest('.button--primary')) {
    const modal = document.getElementById('loginModal');
    if (modal) {
      modal.style.display = 'flex';
    }
  }
});

// RESPONSIVE MENU TOGGLE (agar kerak bo'lsa)
const initResponsiveMenu = () => {
  const menuToggle = document.createElement('button');
  menuToggle.className = 'menu-toggle';
  menuToggle.innerHTML = '☰';
  menuToggle.style.display = 'none';
  
  const headerNav = document.querySelector('.header-navigation');
  
  // Mobile da menyuni yashirish/ko'rsatish
  menuToggle.addEventListener('click', () => {
    headerNav.classList.toggle('active');
  });
  
  // Responsive check
  const checkScreenSize = () => {
    if (window.innerWidth <= 768) {
      menuToggle.style.display = 'block';
      headerNav.classList.add('mobile-hidden');
    } else {
      menuToggle.style.display = 'none';
      headerNav.classList.remove('mobile-hidden', 'active');
    }
  };
  
  // Add toggle button to header
  const headerMainTop = document.querySelector('.header-main__top');
  if (headerMainTop) {
    headerMainTop.appendChild(menuToggle);
  }
  
  window.addEventListener('resize', checkScreenSize);
  checkScreenSize();
};

// Initialize responsive menu
// initResponsiveMenu(); // Agar responsive menyu kerak bo'lsa, bu qatorni oching

console.log('Uzum Market JavaScript loaded successfully!');