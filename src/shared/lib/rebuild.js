(() => {
  const bar = document.querySelector('.progress');
  let pending = false;
  function update() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
    bar.style.transform = 'scaleX(' + progress + ')';
    pending = false;
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(document.querySelector('main'));
  const copyButton = document.querySelector('[data-copy-email]');
  if (copyButton && navigator.clipboard) {
    const status = document.getElementById('copy-status');
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copyButton.dataset.copyEmail);
        status.textContent = 'E-mail copiado.';
      } catch {
        status.textContent = 'Selecione o endereço para copiar.';
      }
    });
    copyButton.hidden = false;
  }
  const printButton = document.querySelector('[data-print]');
  if (printButton) {
    printButton.addEventListener('click', () => window.print());
    printButton.hidden = false;
  }
  update();
})();
