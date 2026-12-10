document.addEventListener('click', event => {
  const button = event.target.closest('[data-practice-filter]');
  if (!button) return;
  const section = button.closest('[data-practices]');
  const group = button.dataset.practiceFilter;
  let visibleCount = 0;

  for (const option of section.querySelectorAll('[data-practice-filter]')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  for (const area of section.querySelectorAll('[data-practice-group]')) {
    area.hidden = group !== 'all' && area.dataset.practiceGroup !== group;
    if (!area.hidden) visibleCount++;
  }
  const status = section.querySelector('[data-practice-status]');
  status.textContent = JSON.parse(status.dataset.counts)[visibleCount];
});
