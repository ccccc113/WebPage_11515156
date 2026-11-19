(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      menuButton.querySelector('.menu-icon').textContent = open ? '×' : '☰';
      menuButton.querySelector('.sr-only').textContent = open ? '關閉導覽選單' : '開啟導覽選單';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.querySelector('.menu-icon').textContent = '☰';
        menuButton.querySelector('.sr-only').textContent = '開啟導覽選單';
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.querySelector('.menu-icon').textContent = '☰';
        menuButton.querySelector('.sr-only').textContent = '開啟導覽選單';
        menuButton.focus();
      }
    });
  }

  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = `[暮光咖啡] ${data.get('topic')}`;
      const body = [
        `稱呼：${data.get('name') || '未填寫'}`,
        `回覆信箱：${data.get('email') || '未填寫'}`,
        '',
        data.get('message')
      ].join('\n');
      const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const status = document.querySelector('#form-status');
      status.textContent = '已準備郵件草稿，請在郵件程式中確認收件者後寄出。';
      window.location.href = mailto;
    });
  }
})();
