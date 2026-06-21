// ===== FOOD DATA =====
const foodData = {
  burger: {
    emoji: '🍔',
    name: 'Burgers',
    desc: 'Juicy patties, toasted buns, fresh veggies — built your way. Classic, Double-smash, or Crispy Chicken. Every bite hits different.'
  },
  sandwich: {
    emoji: '🥪',
    name: 'Sandwiches',
    desc: 'Grilled, Club, and Loaded styles. Stacked with fillings that actually fill you up. Perfect for lunch or a heavy snack attack.'
  },
  fries: {
    emoji: '🍟',
    name: 'Fries',
    desc: 'Perfectly seasoned, golden, and crispy. Get them plain, cheesy, or fully loaded with toppings. The ultimate sidekick (or main event).'
  },
  pizza: {
    emoji: '🍕',
    name: 'Pizza',
    desc: 'Thin crust, pan, or stuffed — your call. Fresh toppings, real mozzarella, baked hot. Sharing optional (but honestly… maybe not).'
  },
  pasta: {
    emoji: '🍝',
    name: 'Pasta',
    desc: 'Arrabbiata that kicks, Alfredo that comforts, Pesto that surprises. Made fresh, sauced right, served fast.'
  },
  dessert: {
    emoji: '🍰',
    name: 'Desserts',
    desc: 'Cakes, thick shakes, sundaes with all the toppings. The perfect ending to a perfect meal — or just a reward for existing.'
  },
  momos: {
    emoji: '🥟',
    name: 'Momos',
    desc: 'Steamed, Fried, or Tandoori — juicy dumplings packed with flavor, served with spicy chutney. A snack that never disappoints.'
  },
  mojito: {
    emoji: '🍹',
    name: 'Mojito',
    desc: 'Classic, Minty, or Berry Blast — cool, fizzy, and refreshing. The perfect sip to wash down all that good food.'
  }
};

const WHATSAPP_URL = 'https://wa.me/917845645254?text=Hi';

// ===== POPUP LOGIC =====
const popup      = document.getElementById('foodPopup');
const popupEmoji = document.getElementById('popupEmoji');
const popupName  = document.getElementById('popupName');
const popupDesc  = document.getElementById('popupDesc');
const popupClose = document.getElementById('popupClose');

function openPopup(key) {
  const d = foodData[key];
  if (!d) return;
  popupEmoji.textContent = d.emoji;
  popupName.textContent  = d.name;
  popupDesc.textContent  = d.desc;
  popup.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePopup() {
  popup.classList.remove('active');
  document.body.style.overflow = '';
}

// Hero floating food
document.querySelectorAll('.food-float').forEach(el => {
  el.addEventListener('click', () => openPopup(el.id));
});

// Menu grid items
document.querySelectorAll('.menu-item').forEach(el => {
  el.addEventListener('click', () => openPopup(el.dataset.food));
});

popupClose.addEventListener('click', closePopup);
popup.addEventListener('click', e => { if (e.target === popup) closePopup(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

// ===== QR CODE GENERATOR =====
// Minimal QR-like visual (pattern-based SVG pointing to WhatsApp link)
// For production, replace with a real QR library or use a QR API
function generateQR(url) {
  // Free QR API — works once deployed (no local file dependencies)
  const encoded = encodeURIComponent(url);
  return `<img
    src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encoded}&bgcolor=FFF8E7&color=1C1207&margin=4"
    alt="Scan to order on WhatsApp"
    width="160"
    height="160"
    style="border-radius:8px; display:block;"
  />`;
}

const qrBox = document.getElementById('qrBox');
if (qrBox) {
  qrBox.innerHTML = generateQR(WHATSAPP_URL);
}

// ===== SCROLL ENTRANCE ANIMATION =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.menu-item, .vibe-card, .how-step, .qr-frame').forEach(el => {
  el.classList.add('observe');
  observer.observe(el);
});

// Inject scroll animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
  .observe {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .observe.in-view {
    opacity: 1;
    transform: translateY(0);
  }
  .menu-item:nth-child(1).in-view { transition-delay: 0.05s; }
  .menu-item:nth-child(2).in-view { transition-delay: 0.10s; }
  .menu-item:nth-child(3).in-view { transition-delay: 0.15s; }
  .menu-item:nth-child(4).in-view { transition-delay: 0.20s; }
  .menu-item:nth-child(5).in-view { transition-delay: 0.25s; }
  .menu-item:nth-child(6).in-view { transition-delay: 0.30s; }
`;
document.head.appendChild(style);
