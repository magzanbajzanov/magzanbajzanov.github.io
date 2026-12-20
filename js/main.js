// «Недавно просмотренные»: названия открытых проектов хранятся только в localStorage этого браузера.
const KEY = 'recentProjects';
const LIMIT = 3;

function readRecent() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}

function showRecent() {
  const items = readRecent();
  const box = document.getElementById('recent');
  const list = document.getElementById('recent-list');
  list.replaceChildren(...items.map((title) => Object.assign(document.createElement('li'), { textContent: title })));
  box.hidden = items.length === 0;
}

document.querySelectorAll('.project .more').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.project');
    const title = card.querySelector('h3').textContent;
    const next = [title, ...readRecent().filter((t) => t !== title)].slice(0, LIMIT);
    localStorage.setItem(KEY, JSON.stringify(next));
    card.classList.toggle('open');
    showRecent();
  });
});

document.getElementById('recent-clear').addEventListener('click', () => {
  localStorage.removeItem(KEY);
  showRecent();
});

showRecent();
