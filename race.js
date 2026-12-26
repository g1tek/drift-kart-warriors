const row = document.querySelector('.circuits');
const cards = Array.from(row.children);
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
function step() { return cards[1].offsetLeft - cards[0].offsetLeft; }
function page() {
  const start = Math.max(1, Math.round(row.scrollLeft / step()) + 1);
  const end = Math.min(cards.length, start + Math.round(row.clientWidth / step()) - 1);
  const range = (end > start ? start+'–'+end : start)+' / '+cards.length;
  const position = document.querySelector('#position');
  if (position.textContent !== range) position.textContent = range;
  prev.disabled = row.scrollLeft < 2;
  next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth-2;
}
prev.onclick = () => row.scrollBy({left:-step()});
next.onclick = () => row.scrollBy({left:step()});
row.addEventListener('scroll',page);
window.addEventListener('resize',page);
page();
const racers = document.querySelectorAll('.faces button');
for (const racer of racers) racer.onclick = () => {
  for (const other of racers) other.setAttribute('aria-pressed', String(other === racer));
  document.querySelector('#driver').className = racer.querySelector('.portrait').className;
  document.querySelector('figcaption b').textContent = racer.getAttribute('aria-label');
  document.querySelector('figcaption span').textContent = racer.dataset.kart;
};
