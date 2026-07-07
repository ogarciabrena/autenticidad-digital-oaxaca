// Elemento firma: ruido (ignorancia) -> código resuelto (verificado)
(function () {
  const grid = document.getElementById('noise-grid');
  const caption = document.getElementById('resolve-caption');
  if (!grid) return;

  const SIZE = 16;
  const TOTAL = SIZE * SIZE;
  const cells = [];

  // Patrón objetivo: una cruz + marco tipo "código verificado", no un QR real,
  // solo una silueta reconocible del concepto.
  const target = new Set();
  for (let i = 0; i < SIZE; i++) {
    target.add(i * SIZE); target.add(i * SIZE + SIZE - 1);
    target.add(i); target.add((SIZE - 1) * SIZE + i);
  }
  for (let i = 5; i < 11; i++) {
    for (let j = 5; j < 11; j++) {
      if ((i + j) % 2 === 0) target.add(i * SIZE + j);
    }
  }

  for (let i = 0; i < TOTAL; i++) {
    const cell = document.createElement('div');
    cell.className = 'noise-cell';
    grid.appendChild(cell);
    cells.push(cell);
  }

  function randomize() {
    cells.forEach((c) => {
      const on = Math.random() > 0.55;
      c.style.background = on ? 'var(--paper-dim)' : 'transparent';
      c.style.opacity = on ? String(0.3 + Math.random() * 0.5) : '0.15';
    });
  }

  let noiseTimer = setInterval(randomize, 220);
  randomize();

  function resolve() {
    clearInterval(noiseTimer);
    cells.forEach((c, i) => {
      const delay = (i % SIZE) * 12 + Math.floor(i / SIZE) * 12;
      setTimeout(() => {
        if (target.has(i)) {
          c.style.background = 'var(--verde)';
          c.style.opacity = '1';
        } else {
          c.style.background = 'transparent';
          c.style.opacity = '0.08';
        }
      }, delay);
    });
    if (caption) caption.innerHTML = 'Así se ve con un <strong>certificado verificable</strong>.';
  }

  function unresolve() {
    if (caption) caption.innerHTML = 'Así se ve comprar sin poder verificar. <span style="opacity:0.7;">Pasa el cursor.</span>';
    noiseTimer = setInterval(randomize, 220);
  }

  const stage = grid.closest('.resolve-stage');
  stage.addEventListener('mouseenter', resolve);
  stage.addEventListener('mouseleave', unresolve);
  stage.addEventListener('touchstart', resolve, { passive: true });
})();
