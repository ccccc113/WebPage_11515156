(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const setMenu = open => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    menuButton.querySelector('.menu-icon').textContent = open ? '×' : '☰';
    menuButton.querySelector('.sr-only').textContent = open ? '關閉導覽選單' : '開啟導覽選單';
  };
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuButton.focus(); }
    });
  }

  const filterButtons = document.querySelectorAll('.filter-button');
  const beans = document.querySelectorAll('.bean-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    beans.forEach(bean => { bean.hidden = selected !== 'all' && bean.dataset.flavor !== selected; });
  }));

  const calculator = document.querySelector('#ratio-calculator');
  if (calculator) {
    const gramsInput = calculator.querySelector('#coffee-grams');
    const output = calculator.querySelector('#water-output');
    const status = calculator.querySelector('#ratio-status');
    const updateRatio = () => {
      const grams = Number(gramsInput.value);
      if (!Number.isFinite(grams) || grams < 1 || grams > 100) {
        output.value = '—';
        status.textContent = '請輸入 1 到 100 克的咖啡粉量。';
        return;
      }
      const water = Math.round(grams * 15);
      output.value = String(water);
      status.textContent = `參考注水量：${water} ml（粉水比 1:15）`;
    };
    gramsInput.addEventListener('input', updateRatio);
    calculator.addEventListener('submit', event => event.preventDefault());
    updateRatio();
  }
})();
