const clock = document.querySelector('#clock');
function updateClock() {
  if (clock) clock.textContent = `${new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' }).format(new Date())} GMT+7`;
}
updateClock();
setInterval(updateClock, 60000);
document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-tab]').forEach(tab => {
    const selected = tab === button;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
    document.getElementById(tab.dataset.tab).hidden = !selected;
  });
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('revealed');
    revealObserver.unobserve(entry.target);
  });
});
document.querySelectorAll('[data-reveal]').forEach(element => revealObserver.observe(element));
document.querySelectorAll('[data-tab]').forEach(button => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.dataset.tab);
    panel.classList.add('entering');
    panel.addEventListener('animationend', () => panel.classList.remove('entering'), { once: true });
  });
});
