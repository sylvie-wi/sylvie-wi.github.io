/* ==========================================================================
   CHENUKA WIJESUNDARA [aka sylvie] - Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. CRT Mode Scanline Toggle
  const crtToggleBtn = document.getElementById('crt-toggle');
  const prefersCrt = localStorage.getItem('sylvie_crt_mode');

  if (prefersCrt === 'enabled') {
    document.body.classList.add('crt-mode');
    if (crtToggleBtn) crtToggleBtn.textContent = 'CRT: [ON]';
  }

  if (crtToggleBtn) {
    crtToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('crt-mode');
      const isCrt = document.body.classList.contains('crt-mode');
      localStorage.setItem('sylvie_crt_mode', isCrt ? 'enabled' : 'disabled');
      crtToggleBtn.textContent = isCrt ? 'CRT: [ON]' : 'CRT: [OFF]';
    });
  }

  // 2. Tactile Copy to Clipboard for Handles / Email
  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = btn.innerHTML;
        btn.innerHTML = `<span style="color: var(--retro-sage);">✓ COPIED!</span>`;
        setTimeout(() => {
          btn.innerHTML = originalText;
        }, 2000);
      } catch (err) {
        console.warn('Clipboard write failed:', err);
      }
    });
  });

  // 3. Retro Terminal Easter Egg
  console.log(`
%c======================================================
  CHENUKA WIJESUNDARA // [aka sylvie]
  Civil Engineering · Game Dev · Hardware Tinkerer
  Website: sylvie-wi.github.io
======================================================
%cStatus: Systems Nominal. Feel free to explore the code!`,
  'color: #ff6a1a; font-family: monospace; font-weight: bold; font-size: 13px;',
  'color: #62b4b0; font-family: monospace; font-size: 11px;'
  );
});
