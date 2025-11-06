let searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () =>
{
    searchForm.classList.toggle('active'); 
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navBar.classList.remove('active');
}



let shoppingCart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () =>
{
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navBar.classList.remove('active');
}



let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () =>
{
    loginForm.classList.toggle('active'); 
    shoppingCart.classList.remove('active');
    searchForm.classList.remove('active');
    navBar.classList.remove('active');
}    



let navBar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () =>
{
    navBar.classList.toggle('active');
    loginForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    searchForm.classList.remove('active');   
}    

window.onscroll = () =>
{
    navBar.classList.remove('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
}    


// Prevent page jump when clicking "Add To Cart" (anchors with href="#")
document.addEventListener('click', function(e){
  const target = e.target;
  if (!(target instanceof Element)) return;
  const btn = target.classList.contains('btn') ? target : target.closest('.btn');
  if (btn && /add\s*to\s*cart/i.test(btn.textContent || '')) {
    e.preventDefault();
  }
});

// Cart: state, render, and handlers
const cartState = { items: [] }; // {name, price, img, qty}

function parsePrice(text){
  const m = (text || '').match(/\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : 0;
}

function renderCart(){
  const container = document.querySelector('.shopping-cart .cart-items');
  const totalEl = document.querySelector('.shopping-cart .total');
  if (!container || !totalEl) return;
  container.innerHTML = '';
  let total = 0;
  cartState.items.forEach((it, idx) => {
    total += it.price * it.qty;
    const row = document.createElement('div');
    row.className = 'flex items-center gap-4 relative my-3';
    row.innerHTML = `
      <i class="fa fa-trash absolute top-1/2 right-8 text-[2rem] text-light-gray cursor-pointer -translate-y-1/2 hover:text-brand" data-remove-index="${idx}"></i>
      <img src="${it.img}" alt="${it.name}" class="h-40">
      <div class="content">
        <h3 class="text-dark-gray text-[1.6rem] pb-3">${it.name}</h3>
        <span class="price text-light-gray text-[1.5rem]">${it.price}৳ </span>
        <span class="quantity text-light-gray text-[1.5rem] pl-3">Qty : ${it.qty}</span>
      </div>
    `;
    container.appendChild(row);
  });
  totalEl.textContent = `Total : ${Math.round(total)}৳`;
}

function addToCartFromCard(card){
  const name = (card.querySelector('h3')?.textContent || '').trim();
  const priceText = card.querySelector('p')?.textContent || '';
  const price = parsePrice(priceText);
  const img = card.querySelector('img')?.getAttribute('src') || '';
  if (!name || !price) return;
  const existing = cartState.items.find(it => it.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cartState.items.push({ name, price, img, qty: 1 });
  }
  renderCart();
  shoppingCart.classList.add('active');
}

document.addEventListener('click', function(e){
  const target = e.target;
  if (!(target instanceof Element)) return;
  const removeIdx = target.getAttribute('data-remove-index');
  if (removeIdx !== null) {
    const idx = parseInt(removeIdx, 10);
    if (!isNaN(idx)) {
      cartState.items.splice(idx, 1);
      renderCart();
    }
    return;
  }
  const btnEl = target.classList.contains('btn') ? target : target.closest('.btn');
  if (btnEl && /add\s*to\s*cart/i.test(btnEl.textContent || '')) {
    const card = btnEl.closest('.box');
    if (card) addToCartFromCard(card);
  }
});

// Build product slider from existing grid and init with faster autoplay than reviews
(function initProductSlider(){
  const wrapper = document.getElementById('product-swiper-wrapper');
  const grid = document.getElementById('all-products-grid');
  if (!wrapper || !grid) return;

  const cards = Array.from(grid.querySelectorAll('[data-product-card]'));
  cards.forEach(card => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.appendChild(card.cloneNode(true));
    wrapper.appendChild(slide);
  });

  document.querySelectorAll('.product-slider').forEach(function(el){
    new Swiper(el, {
      loop: true,
      spaceBetween: 24,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 4 },
      },
    });
  });

  const seeMoreBtn = document.getElementById('see-more-products');
  const sliderContainer = document.querySelector('.product-slider');
  if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', function(){
      grid.classList.remove('hidden');
      if (sliderContainer) sliderContainer.classList.add('hidden');
      seeMoreBtn.classList.add('hidden');
    });
  }
})();



document.querySelectorAll('.review-slider').forEach(function(el){
  new Swiper(el, {
    loop: true,
    spaceBetween: 24,
    autoplay: {
      delay: 5500,
      disableOnInteraction: false,
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
});

// Scroll reveal animations for all sections except home and footer
(function setupScrollReveal() {
  const sections = Array.from(document.querySelectorAll('section'))
    .filter(sec => !sec.classList.contains('home') && !sec.classList.contains('footer'));

  // Choose sensible defaults for what to reveal inside a section
  const findTargetsWithin = (section) => {
    const candidates = [
      '.heading',
      '.box',
      '.box-container > *',
      '.content',
      '.swiper',
    ];
    const elements = new Set();
    candidates.forEach(sel => section.querySelectorAll(sel).forEach(el => elements.add(el)));
    return Array.from(elements);
  };

  const targets = sections.flatMap(findTargetsWithin);

  if (targets.length === 0) return;

  // Initialize hidden state
  targets.forEach(el => {
    el.classList.add('opacity-0');
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.remove('opacity-0');
        el.classList.add('animate-fadeInUp');
        obs.unobserve(el);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.15,
  });

  targets.forEach(el => observer.observe(el));
})();