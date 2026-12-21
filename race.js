const theme = document.querySelector('#theme');
const label = document.querySelector('#sound-label');
const listen = document.querySelector('#listen');
const changeSong = document.querySelector('#change-song');
const songName = document.querySelector('#song-name');
const songs = [
  { title: songName.textContent, place: 'Home', src: theme.src },
  { title: 'Checkpoint Groove', place: 'Skyhaven', src: theme.dataset.skyhaven }
];
let song = 0;

function updatePlayer() {
  const current = songs[song];
  const action = theme.paused ? 'Play' : 'Pause';
  listen.setAttribute('aria-label', action + ' ' + current.title);
  listen.classList.toggle('playing', !theme.paused);
  songName.textContent = current.title;
  label.textContent = current.place + ' · 0:45';
  changeSong.title = 'Switch to ' + songs[1-song].place + ' music';
  changeSong.setAttribute('aria-label', changeSong.title);
}

async function playPreview() {
  const requested = song;
  try {
    await theme.play();
  } catch (error) {
    if (requested !== song || error.name === 'AbortError') return;
    updatePlayer();
    label.textContent = 'Retry audio';
  }
}
listen.addEventListener('click', () => {
  if (theme.paused) playPreview();
  else theme.pause();
});
changeSong.addEventListener('click', () => {
  const resume = !theme.paused;
  song = 1 - song;
  theme.src = songs[song].src;
  updatePlayer();
  if (resume) playPreview();
});
theme.addEventListener('play', updatePlayer);
theme.addEventListener('pause', updatePlayer);
theme.addEventListener('ended', updatePlayer);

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
