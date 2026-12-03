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
