// Fill the long page with product tiles, so the full-page capture needs many scrolls.
for (const id of ['rec', 'new', 'best', 'like']) {
  const grid = document.getElementById(id);
  for (let i = 1; i <= 8; i++) {
    grid.insertAdjacentHTML('beforeend',
      `<a class="product" href="#"><div class="img">Item ${i}</div><span>${id} item ${i}</span><b>$${40 + i * 5}.00</b></a>`);
  }
}

// Mega menu: one click opens, the next click closes (same toggle as the real site).
const btn = document.getElementById('menu-bags');
const mega = document.getElementById('mega-bags');
btn.addEventListener('click', () => {
  mega.hidden = !mega.hidden;
  btn.setAttribute('aria-expanded', String(!mega.hidden));
});

// Promo popup shows only sometimes, like the real one. ?popup=1 forces it, ?popup=0 hides it.
const p = new URLSearchParams(location.search).get('popup');
const show = p === '1' || (p !== '0' && Math.random() < 0.5);
const popup = document.getElementById('promo-popup');
if (show) setTimeout(() => { popup.hidden = false; }, 800);
for (const id of ['popup-close', 'decline']) {
  document.getElementById(id).addEventListener('click', () => { popup.hidden = true; });
}

document.getElementById('promo-strip-close').addEventListener('click', () => {
  document.getElementById('promo-strip').remove();
});
