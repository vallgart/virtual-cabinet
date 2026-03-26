document.addEventListener('DOMContentLoaded', () => {
  initFAQ();
  initModal();
});

/* === FAQ === */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach((item, idx) => {
    const btn = item.querySelector('.faq-question');
    const panel = item.querySelector('.faq-answer');
    if (!btn || !panel) return;

    // генерим id (убираем зависимость от HTML)
    btn.id = `faq_q_${idx + 1}`;
    panel.id = `faq_a_${idx + 1}`;

    btn.setAttribute('aria-controls', panel.id);
    btn.setAttribute('aria-expanded', 'false');

    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', btn.id);

    panel.hidden = true;
  });

  let activeItem = null;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;

    const item = btn.closest('.faq-item');
    const panel = item.querySelector('.faq-answer');

    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // закрываем предыдущий
    if (activeItem && activeItem !== item) {
      const prevBtn = activeItem.querySelector('.faq-question');
      const prevPanel = activeItem.querySelector('.faq-answer');

      prevBtn.setAttribute('aria-expanded', 'false');
      prevPanel.hidden = true;
      activeItem.classList.remove('active-state');
    }

    // переключаем текущий
    btn.setAttribute('aria-expanded', String(!isOpen));
    panel.hidden = isOpen;
    item.classList.toggle('active-state', !isOpen);

    activeItem = !isOpen ? item : null;
  });
}

/* === MODAL === */
function initModal() {
  const modal = document.getElementById('modal');
  const openBtn = document.getElementById('openModal');

  if (!modal || !openBtn) return;

  const form = modal.querySelector('.modal-body');

  const nameInput = form.querySelector('input[type="text"]');
  const phoneInput = form.querySelector('input[type="tel"]');

  // открытие
  openBtn.addEventListener('click', () => {
    modal.showModal();
    document.body.classList.add('no-scroll');
  });

  // закрытие
  modal.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
  });

  // клик вне
  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();

    const isInside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;

    if (!isInside) modal.close();
  });

  // ✅ ВАЛИДАЦИЯ

  nameInput.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-zА-Яа-яЁё\s]/g, '');
  });

  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '');
  });
}
