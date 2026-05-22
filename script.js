// ── COUNTDOWN ────────────────────────────
const end = new Date();
end.setDate(end.getDate() + 2);
end.setHours(end.getHours() + 14);
end.setMinutes(end.getMinutes() + 33);
end.setSeconds(end.getSeconds() + 9);

const els = {
  d: document.getElementById('cd-d'),
  h: document.getElementById('cd-h'),
  m: document.getElementById('cd-m'),
  s: document.getElementById('cd-s')
};

function tick() {
  const diff = end - Date.now();
  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<div style="font-family:var(--serif);color:var(--muted);letter-spacing:.15em;font-size:.8rem">AUCTION CLOSED</div>';
    return;
  }
  const pad = n => String(n).padStart(2, '0');
  els.d.textContent = pad(Math.floor(diff / 86400000));
  els.h.textContent = pad(Math.floor(diff % 86400000 / 3600000));
  els.m.textContent = pad(Math.floor(diff % 3600000 / 60000));
  els.s.textContent = pad(Math.floor(diff % 60000 / 1000));
}
tick();
setInterval(tick, 1000);

// ── BID SYSTEM ───────────────────────────
const BIDDERS = ['Anonymous Bidder', 'House of Grimaldi', 'The Meridian Trust', 'Mr. K.', 'Private Collection', 'Lord Ashbury IV'];
let bids = [
  { name: 'Anonymous Bidder', amount: 847000, when: '2 min ago' },
  { name: 'House of Grimaldi', amount: 820000, when: '14 min ago' },
  { name: 'Mr. K.', amount: 795000, when: '28 min ago' },
  { name: 'Estate of V. Harrow', amount: 770000, when: '1 hr ago' }
];
let next = 870000;

const btn = document.getElementById('bid-btn');
const list = document.getElementById('bids-list');
const display = document.getElementById('bid-display');
const holder = document.getElementById('bid-holder');

function fmt(n) {
  return '£' + n.toLocaleString('en-GB');
}

function renderBids() {
  list.innerHTML = '';
  bids.slice(0, 4).forEach((b, i) => {
    const li = document.createElement('li');
    if (i === 0) li.classList.add('current', 'new-bid');
    li.innerHTML = `<span>${b.name}</span><span>${fmt(b.amount)}</span><time>${b.when}</time>`;
    list.appendChild(li);
    // Remove flash class after animation
    if (i === 0) setTimeout(() => li.classList.remove('new-bid'), 1300);
  });
}

function push(name, amount, when) {
  bids = [{ name, amount, when }, ...bids];
  renderBids();
  display.textContent = '£ ' + amount.toLocaleString('en-GB');
  holder.textContent = name + ' · ' + when;
}

btn.addEventListener('click', () => {
  if (btn.classList.contains('placed')) return;

  push('You', next, 'just now');
  next += 23000;

  btn.classList.add('placed');
  btn.textContent = 'Bid Placed ✓';

  setTimeout(() => {
    btn.classList.remove('placed');
    btn.textContent = 'Place Bid — ' + fmt(next);
  }, 2600);

  // Counter bid after delay
  setTimeout(() => {
    const rival = BIDDERS[Math.floor(Math.random() * BIDDERS.length)];
    push(rival, next, 'just now');
    next += 23000;
    btn.textContent = 'Place Bid — ' + fmt(next);
  }, 4200);
});

// ── SCROLL REVEALS ───────────────────────
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
