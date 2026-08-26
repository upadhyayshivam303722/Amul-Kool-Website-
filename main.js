import confetti from 'canvas-confetti';

/* ========================================================
   FULL-SCREEN 240-FRAME SCROLL ANIMATION & WEBSITE LOGIC
   ======================================================== */
const TOTAL_FRAMES = 240;
const FRAME_PATH_PREFIX = '/frames/ezgif-frame-';
const FRAME_EXT = '.jpg';

const state = {
  frames: [],
  loadedCount: 0,
  targetFrame: 1,
  currentFrame: 1,
  cart: [],
};

// DOM Elements
const preloader = document.getElementById('preloader');
const progressBar = document.getElementById('progress-bar');
const loaderPercent = document.getElementById('loader-percent');
const scrollSpacer = document.getElementById('scroll-spacer');
const canvas = document.getElementById('animation-canvas');
const ctx = canvas.getContext('2d', { alpha: false });

const siteNavbar = document.getElementById('site-navbar');
const navMobileToggle = document.getElementById('nav-mobile-toggle');
const navMobileMenu = document.getElementById('nav-mobile-menu');
const navCartBtn = document.getElementById('nav-cart-btn');
const cartBadgeCount = document.getElementById('cart-badge-count');

const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartItemsList = document.getElementById('cart-items-list');
const cartEmptyState = document.getElementById('cart-empty-state');
const cartSubtotalVal = document.getElementById('cart-subtotal-val');
const cartTotalVal = document.getElementById('cart-total-val');
const checkoutBtn = document.getElementById('checkout-btn');

const citySelect = document.getElementById('city-select');
const cityEtaText = document.getElementById('city-eta-text');
const cityNameDisplay = document.getElementById('city-name-display');

const toastContainer = document.getElementById('toast-container');

/* ========================================================
   1. FRAME PRELOADER
   ======================================================== */
function getFrameUrl(index) {
  const padded = String(index).padStart(3, '0');
  return `${FRAME_PATH_PREFIX}${padded}${FRAME_EXT}`;
}

async function preloadFrames() {
  const promises = [];

  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    promises.push(
      new Promise((resolve) => {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          state.frames[i] = img;
          state.loadedCount++;
          updateProgress();
          if (i === 1 && state.loadedCount === 1) {
            renderFrame(1);
          }
          resolve();
        };
        img.onerror = () => {
          console.warn(`Frame ${i} failed to load`);
          state.loadedCount++;
          updateProgress();
          resolve();
        };
      })
    );
  }

  await Promise.all(promises);
  setTimeout(finishLoading, 300);
}

function updateProgress() {
  const percent = Math.round((state.loadedCount / TOTAL_FRAMES) * 100);
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (loaderPercent) loaderPercent.textContent = `${percent}%`;
}

function finishLoading() {
  if (preloader) preloader.classList.add('hidden');
  requestAnimationFrame(animationLoop);
}

/* ========================================================
   2. CANVAS RENDERING (FULL SCREEN COVER & RETINA SCALING)
   ======================================================== */
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const w = window.innerWidth;
  const h = window.innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;

  ctx.scale(dpr, dpr);
  renderFrame(Math.round(state.currentFrame));
}

function renderFrame(frameIndex) {
  const index = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameIndex)));
  const img = state.frames[index];
  if (!img) return;

  const cw = window.innerWidth;
  const ch = window.innerHeight;

  // Background matching frame tone
  ctx.fillStyle = '#f89ab0';
  ctx.fillRect(0, 0, cw, ch);

  // Full-Screen Aspect-Ratio Centered Fitting
  const imgRatio = img.width / img.height;
  const canvasRatio = cw / ch;

  let dw, dh, dx, dy;

  if (canvasRatio > imgRatio) {
    dh = ch;
    dw = ch * imgRatio;
    dx = (cw - dw) / 2;
    dy = 0;
  } else {
    dw = cw;
    dh = cw / imgRatio;
    dx = 0;
    dy = (ch - dh) / 2;
  }

  ctx.drawImage(img, dx, dy, dw, dh);
}

/* ========================================================
   3. ANIMATION LOOP & LERP SMOOTHING
   ======================================================== */
function animationLoop() {
  const diff = state.targetFrame - state.currentFrame;
  if (Math.abs(diff) > 0.01) {
    state.currentFrame += diff * 0.18;
    renderFrame(state.currentFrame);
  }
  requestAnimationFrame(animationLoop);
}

/* ========================================================
   4. SCROLL PROGRESS DRIVER & NAVBAR DYNAMICS
   ======================================================== */
function handleScroll() {
  const scrollY = window.scrollY;

  // Navbar background adaptation
  if (siteNavbar) {
    if (scrollY > 50) {
      siteNavbar.classList.add('scrolled');
    } else {
      siteNavbar.classList.remove('scrolled');
    }
  }

  if (scrollSpacer) {
    const maxScroll = scrollSpacer.offsetHeight - window.innerHeight;
    if (maxScroll > 0) {
      // Calculate 0.0 -> 1.0 progress across the scroll spacer
      const scrollProgress = Math.max(0, Math.min(1, scrollY / maxScroll));

      // Map progress to Frame 1 -> 240
      const mappedFrame = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(1 + scrollProgress * (TOTAL_FRAMES - 1))));
      state.targetFrame = mappedFrame;

      // Headline and subheadline fade away smoothly by 30% scroll
      const heroOverlay = document.getElementById('scroll-hero-overlay');
      if (heroOverlay) {
        const fadeThreshold = 0.30; // Fades out completely by 30% scroll
        if (scrollProgress < fadeThreshold) {
          const opacity = 1 - (scrollProgress / fadeThreshold);
          const translateYOffset = -(scrollProgress / fadeThreshold) * 40;
          heroOverlay.style.opacity = opacity.toFixed(3);
          heroOverlay.style.transform = `translate(-50%, ${translateYOffset}px)`;
          heroOverlay.style.visibility = 'visible';
        } else {
          heroOverlay.style.opacity = '0';
          heroOverlay.style.visibility = 'hidden';
        }
      }
    }
  }

  // Scroll prompt fade
  const hint = document.querySelector('.scroll-hint');
  if (hint) {
    if (scrollY > 60) {
      hint.style.opacity = '0';
    } else {
      hint.style.opacity = '1';
    }
  }

  updateActiveNavMenu();
}

function updateActiveNavMenu() {
  const sections = [
    { id: 'scroll-spacer', link: 'a[href="#scroll-spacer"]' },
    { id: 'flavors', link: 'a[href="#flavors"]' },
    { id: 'nutrition', link: 'a[href="#nutrition"]' },
    { id: 'why-kool', link: 'a[href="#why-kool"]' },
    { id: 'store-locator', link: 'a[href="#store-locator"]' },
    { id: 'order-now', link: 'a[href="#order-now"]' },
  ];

  const scrollPos = window.scrollY + 120;

  for (let i = sections.length - 1; i >= 0; i--) {
    const sec = document.getElementById(sections[i].id);
    if (sec && sec.offsetTop <= scrollPos) {
      document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
      const activeEl = document.querySelector(`.nav-links ${sections[i].link}`);
      if (activeEl) activeEl.classList.add('active');
      break;
    }
  }
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = siteNavbar ? siteNavbar.offsetHeight : 0;
        const targetOffset = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetOffset,
          behavior: 'smooth',
        });

        if (navMobileMenu) navMobileMenu.classList.remove('open');
      }
    });
  });
}

/* ========================================================
   5. SHOPPING CART & ORDER LOGIC
   ======================================================== */
function addToCart(productName, price) {
  const existing = state.cart.find((item) => item.name === productName);
  if (existing) {
    existing.qty++;
  } else {
    state.cart.push({ name: productName, price: Number(price), qty: 1 });
  }

  updateCartUI();
  showToast(`🛒 Added "${productName}" to cart!`, 'success');

  if (navCartBtn) {
    navCartBtn.style.transform = 'scale(1.2)';
    setTimeout(() => (navCartBtn.style.transform = ''), 200);
  }
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadgeCount) cartBadgeCount.textContent = totalCount;

  if (state.cart.length === 0) {
    if (cartEmptyState) cartEmptyState.style.display = 'block';
    if (cartItemsList) cartItemsList.innerHTML = '';
    if (cartSubtotalVal) cartSubtotalVal.textContent = '₹0';
    if (cartTotalVal) cartTotalVal.textContent = '₹0';
    return;
  }

  if (cartEmptyState) cartEmptyState.style.display = 'none';
  if (cartItemsList) cartItemsList.innerHTML = '';

  let subtotal = 0;

  state.cart.forEach((item, index) => {
    subtotal += item.price * item.qty;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item-card';
    itemEl.innerHTML = `
      <div class="item-info">
        <h4>${item.name}</h4>
        <span class="item-price">₹${item.price} each</span>
      </div>
      <div class="item-controls">
        <button class="qty-btn dec-btn" data-index="${index}">-</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn inc-btn" data-index="${index}">+</button>
      </div>
    `;
    cartItemsList.appendChild(itemEl);
  });

  if (cartSubtotalVal) cartSubtotalVal.textContent = `₹${subtotal}`;
  if (cartTotalVal) cartTotalVal.textContent = `₹${subtotal}`;

  document.querySelectorAll('.dec-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = e.target.dataset.index;
      state.cart[idx].qty--;
      if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
      }
      updateCartUI();
    });
  });

  document.querySelectorAll('.inc-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = e.target.dataset.index;
      state.cart[idx].qty++;
      updateCartUI();
    });
  });
}

function toggleCartDrawer(open) {
  if (open) {
    cartDrawer.classList.add('open');
    cartDrawerOverlay.classList.add('active');
  } else {
    cartDrawer.classList.remove('open');
    cartDrawerOverlay.classList.remove('active');
  }
}

function handleCheckout() {
  if (state.cart.length === 0) {
    showToast('Your cart is empty! Pick your favorite flavors first.', 'info');
    return;
  }

  confetti({
    particleCount: 120,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff2d60', '#004b93', '#ffaec0', '#ffffff', '#ffd700'],
  });

  showToast('🎉 Order Placed Successfully! Your chilled Amul Kool is on the way!', 'success');
  state.cart = [];
  updateCartUI();
  toggleCartDrawer(false);
}

/* ========================================================
   6. STORE LOCATOR CITY SELECTOR
   ======================================================== */
const cityData = {
  mumbai: { name: 'Mumbai', eta: '10-15 min delivery via Swiggy Instamart, Zepto & 420+ Amul Parlours in Mumbai' },
  delhi: { name: 'Delhi NCR', eta: '12-18 min delivery via Blinkit, Instamart & 510+ Amul Parlours across Delhi NCR' },
  ahmedabad: { name: 'Ahmedabad', eta: '10-15 min delivery direct from Anand Dairy Hub & 380+ Amul Parlour Express points in Ahmedabad' },
  bengaluru: { name: 'Bengaluru', eta: '15-20 min quick delivery across Indiranagar, Koramangala & 290+ Amul Outlets' },
  kolkata: { name: 'Kolkata', eta: '15-20 min delivery across Salt Lake, Park Street & 240+ Amul Parlours' },
  chennai: { name: 'Chennai', eta: '15-25 min delivery across T-Nagar, Anna Nagar & 190+ Amul Parlours' },
  hyderabad: { name: 'Hyderabad', eta: '12-18 min delivery across Hitec City, Jubilee Hills & 210+ Amul Outlets' },
  pune: { name: 'Pune', eta: '15-20 min delivery across Kothrud, Viman Nagar & 180+ Amul Parlours' },
};

function handleCityChange(e) {
  const cityKey = e.target.value;
  const data = cityData[cityKey];
  if (data && cityNameDisplay && cityEtaText) {
    cityNameDisplay.textContent = data.name;
    cityEtaText.innerHTML = `${data.eta}.`;
    showToast(`📍 Switched Hub: ${data.name}`, 'info');
  }
}

/* ========================================================
   7. TOAST NOTIFICATION SYSTEM
   ======================================================== */
function showToast(message, type = 'info') {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  
  let icon = 'fa-info-circle';
  if (type === 'success') icon = 'fa-circle-check';
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}" style="color: var(--kool-pink)"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ========================================================
   8. BOOTSTRAP
   ======================================================== */
window.addEventListener('DOMContentLoaded', () => {
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('scroll', handleScroll, { passive: true });

  setupSmoothScroll();

  if (navCartBtn) navCartBtn.addEventListener('click', () => toggleCartDrawer(true));
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', () => toggleCartDrawer(false));
  if (cartDrawerOverlay) cartDrawerOverlay.addEventListener('click', () => toggleCartDrawer(false));
  if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);

  if (navMobileToggle && navMobileMenu) {
    navMobileToggle.addEventListener('click', () => {
      navMobileMenu.classList.toggle('open');
    });
  }

  if (citySelect) citySelect.addEventListener('change', handleCityChange);

  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget;
      const product = target.dataset.product || 'Amul Kool Bottle';
      const price = target.dataset.price || 30;
      addToCart(product, price);
    });
  });

  preloadFrames();
});
