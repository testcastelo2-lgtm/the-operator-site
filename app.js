const dialog = document.querySelector('#file-dialog');
for (const id of ['#open-file', '#open-file-bottom']) {
  document.querySelector(id).addEventListener('click', () => dialog.showModal());
}
document.querySelector('#close-file').addEventListener('click', () => dialog.close());
document.querySelector('#return-map').addEventListener('click', () => {
  dialog.close();
  document.querySelector('.map-frame').scrollIntoView({behavior: 'smooth', block: 'center'});
  document.querySelector('.pin.selected').focus({preventScroll: true});
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
});
const points = [
  {label: 'P01 / TRANSIT', coord: '48° 51′ 24″ N   2° 21′ 08″ E', x:60, y:49},
  {label: 'P02 / RELAIS NORD', coord: '48° 51′ 38″ N   2° 21′ 32″ E', x:56, y:29},
  {label: 'P03 / ZONE OUEST', coord: '48° 51′ 12″ N   2° 20′ 46″ E', x:30, y:72}
];
const pins = [...document.querySelectorAll('.pin')];
function selectPoint(index) {
  pins.forEach((pin, i) => {
    pin.classList.toggle('selected', i === index);
    pin.setAttribute('aria-pressed', String(i === index));
  });
  const p = points[index];
  const label = document.querySelector('#target-label');
  label.textContent = p.label;
  label.style.left = p.x + '%';
  label.style.top = p.y + '%';
  document.querySelector('#coordinates').textContent = p.coord;
}
pins.forEach((pin, i) => pin.addEventListener('click', () => selectPoint(i)));
selectPoint(0);
const navLinks = [...document.querySelectorAll('nav a')];
function updateNav() {
  const hash = location.hash || '#accueil';
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === hash);
    if (a.getAttribute('href') === hash) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', updateNav);
updateNav();
