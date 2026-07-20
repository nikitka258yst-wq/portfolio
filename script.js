// Применяет фильтр по категории и прокручивает к разделу проектов
function applyFilter(filterValue) {
  const tags = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.card');

  tags.forEach(t => t.classList.toggle('active', t.dataset.filter === filterValue));

  cards.forEach(card => {
    const match = filterValue === 'all' || card.dataset.category === filterValue;
    card.classList.toggle('is-hidden', !match);
  });

  const work = document.getElementById('work');
  if (work) work.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Работает на ЛЮБОМ элементе с data-filter — кнопка в шапке,
// ссылка в тексте "о себе", в футере — где угодно на странице
document.querySelectorAll('[data-filter]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    applyFilter(el.dataset.filter);
  });
});

// Если пришли по ссылке вида index.html#branding с ДРУГОЙ страницы
// (например, со страницы проекта) — сразу применяем фильтр и скроллим
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  const validFilters = [...document.querySelectorAll('[data-filter]')].map(el => el.dataset.filter);
  if (hash && validFilters.includes(hash)) {
    applyFilter(hash);
  }
});

// Автоматически подстраивает отступ под реальную высоту шапки
// (на телефоне шапка выше — категории переносятся в несколько строк)
function setHeaderOffset() {
  const header = document.querySelector('.site-header');
  if (header) {
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
}
window.addEventListener('load', setHeaderOffset);
window.addEventListener('resize', setHeaderOffset);
