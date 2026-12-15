const grid = document.getElementById('gallery-grid');
const search = document.getElementById('search');
const empty = document.getElementById('empty');
let activeFilter = 'All';

function render() {
  const term = search.value.trim().toLowerCase();
  const shown = wallpapers.filter(w => {
    const matchesCategory = activeFilter === 'All' || w.category === activeFilter;
    const matchesText = `${w.title} ${w.category} ${w.alt || ''}`.toLowerCase().includes(term);
    return matchesCategory && matchesText;
  });
  grid.innerHTML = shown.map(w => `
    <article class="wall-card">
      <img class="wall-image" src="${escapeAttr(w.image)}" alt="${escapeAttr(w.alt || w.title)}" loading="lazy">
      <div class="wall-info">
        <div><div class="wall-title">${escapeHtml(w.title)}</div><div class="wall-category">${escapeHtml(w.category)}</div></div>
        <a class="download" href="${escapeAttr(w.image)}" download="${escapeAttr(w.downloadName || 'nightwall-wallpaper')}">Download ↓</a>
      </div>
    </article>`).join('');
  empty.hidden = shown.length !== 0;
}
function escapeHtml(s='') { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function escapeAttr(s='') { return escapeHtml(s); }

document.getElementById('filters').addEventListener('click', e => {
  const button = e.target.closest('button[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button));
  render();
});
search.addEventListener('input', render);
document.getElementById('year').textContent = new Date().getFullYear();
render();
