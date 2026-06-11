let currentSection = 'flexbox';
let currentProp = 'flex-direction';

function showSection(name) {
  document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  
  const activePanel = document.getElementById('section-' + name);
  if (activePanel) {
    activePanel.classList.add('active');
    
    // Animación suave de entrada al cambiar de sección
    activePanel.animate([
      { opacity: 0, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], {
      duration: 300,
      easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)'
    });
  }
  
  const navBtn = document.getElementById('nav-' + name);
  if (navBtn) navBtn.classList.add('active');
  currentSection = name;

  document.querySelectorAll('.prop-btn, .section-label').forEach(el => {
    const sec = el.getAttribute('data-section');
    el.style.display = sec === name ? '' : 'none';
  });

  const firstBtn = document.querySelector(`.prop-btn[data-section="${name}"]`);
  if (firstBtn) {
    firstBtn.classList.add('active');
    firstBtn.click();
  }
}

function showProp(name, btnElement) {
  const section = document.getElementById('section-' + currentSection);
  if (!section) return;
  
  section.querySelectorAll('.prop-panel').forEach(p => p.classList.remove('active'));
  
  const target = document.getElementById('prop-' + name);
  if (target) {
    target.classList.add('active');
    
    // Animación suave al cambiar de propiedad dentro de una sección
    target.animate([
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], {
      duration: 250,
      easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)'
    });
  }

  document.querySelectorAll(`.prop-btn[data-section="${currentSection}"]`).forEach(b => b.classList.remove('active'));

  if (btnElement) {
    btnElement.classList.add('active');
  } else {
    const btn = document.querySelector(`.prop-btn[onclick*="${name}"]`);
    if (btn) btn.classList.add('active');
  }
  currentProp = name;
}

function activateValBtn(btn) {
  btn.closest('.value-bar').querySelectorAll('.val-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// Función de micro-animación para el área del demo al cambiar un valor
function animateDemo(containerId) {
  const container = document.getElementById(containerId);
  if (container) {
    container.animate([
      { transform: 'scale(0.97)', opacity: 0.85 },
      { transform: 'scale(1)', opacity: 1 }
    ], {
      duration: 220,
      easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)'
    });
  }
}

function setFD(val, btn) {
  activateValBtn(btn);
  document.getElementById('fd-container').style.flexDirection = val;
  document.getElementById('fd-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">flex</span>; <span class="cs-prop">flex-direction</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('fd-container');
}

function setJC(val, btn) {
  activateValBtn(btn);
  document.getElementById('jc-container').style.justifyContent = val;
  document.getElementById('jc-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">flex</span>; <span class="cs-prop">justify-content</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('jc-container');
}

function setAI(val, btn) {
  activateValBtn(btn);
  document.getElementById('ai-container').style.alignItems = val;
  document.getElementById('ai-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">flex</span>; <span class="cs-prop">align-items</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('ai-container');
}

function setFW(val, btn) {
  activateValBtn(btn);
  document.getElementById('fw-container').style.flexWrap = val;
  document.getElementById('fw-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">flex</span>; <span class="cs-prop">flex-wrap</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('fw-container');
}

function setGF(val, btn) {
  activateValBtn(btn);
  document.getElementById('gf-container').style.gap = val;
  document.getElementById('gf-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">flex</span>; <span class="cs-prop">gap</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('gf-container');
}

function setGTC(val, btn) {
  activateValBtn(btn);
  document.getElementById('gtc-container').style.gridTemplateColumns = val;
  document.getElementById('gtc-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">grid</span>; <span class="cs-prop">grid-template-columns</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('gtc-container');
}

function setGTR(val, btn) {
  activateValBtn(btn);
  document.getElementById('gtr-container').style.gridTemplateRows = val;
  document.getElementById('gtr-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">grid</span>; <span class="cs-prop">grid-template-rows</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('gtr-container');
}

function setGG(val, btn) {
  activateValBtn(btn);
  document.getElementById('gg-container').style.gap = val;
  document.getElementById('gg-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">grid</span>; <span class="cs-prop">gap</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('gg-container');
}

function setJI(val, btn) {
  activateValBtn(btn);
  document.getElementById('ji-container').style.justifyItems = val;
  document.getElementById('ji-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">grid</span>; <span class="cs-prop">justify-items</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('ji-container');
}

function setAIG(val, btn) {
  activateValBtn(btn);
  document.getElementById('aig-container').style.alignItems = val;
  document.getElementById('aig-code').innerHTML = `<span class="cs-sel">.contenedor</span> { <span class="cs-prop">display</span>: <span class="cs-val">grid</span>; <span class="cs-prop">align-items</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('aig-container');
}

function setMargin(val, btn) {
  activateValBtn(btn);
  document.getElementById('margin-box').style.margin = val;
  document.getElementById('margin-code').innerHTML = `<span class="cs-sel">.caja</span> { <span class="cs-prop">margin</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('margin-wrapper');
}

function setPadding(val, btn) {
  activateValBtn(btn);
  document.getElementById('padding-box').style.padding = val;
  document.getElementById('padding-code').innerHTML = `<span class="cs-sel">.caja</span> { <span class="cs-prop">padding</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('padding-box');
}

function setBorder(val, btn) {
  activateValBtn(btn);
  document.getElementById('border-box').style.border = val;
  document.getElementById('border-code').innerHTML = `<span class="cs-sel">.caja</span> { <span class="cs-prop">border</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('border-box');
}

function setBS(val, btn) {
  activateValBtn(btn);
  animateDemo('bs-content');
  animateDemo('bs-border');
}

function updateBoxModel() {
  const marginVal = document.getElementById('slider-margin').value;
  const borderVal = document.getElementById('slider-border').value;
  const paddingVal = document.getElementById('slider-padding').value;

  document.getElementById('val-margin-text').textContent = marginVal + 'px';
  document.getElementById('val-border-text').textContent = borderVal + 'px';
  document.getElementById('val-padding-text').textContent = paddingVal + 'px';

  const marginContainer = document.getElementById('bmi-margin');
  const elementContainer = document.getElementById('bmi-border-container');

  marginContainer.style.padding = marginVal + 'px';
  elementContainer.style.borderWidth = borderVal + 'px';
  elementContainer.style.padding = paddingVal + 'px';

  document.getElementById('code-margin').textContent = marginVal + 'px';
  document.getElementById('code-border').textContent = borderVal + 'px solid #6c63ff';
  document.getElementById('code-padding').textContent = paddingVal + 'px';
}

function setDisplay(val, btn) {
  activateValBtn(btn);
  const area = document.getElementById('display-demo-area');
  const label = document.getElementById('display-label');
  const hint = document.getElementById('display-hint');
  const code = document.getElementById('display-code');

  const hints = {
    block: [
      'block: ocupa todo el ancho disponible, fuerza nueva línea',
      `<div class="d-block">Elemento A — block</div><div class="d-block">Elemento B — block</div><div class="d-block">Elemento C — block</div>`,
      '<strong>block</strong>: div, p, h1–h6 → ocupan todo el ancho, van uno debajo del otro.',
      `<span class="cs-sel">.elemento</span> { <span class="cs-prop">display</span>: <span class="cs-val">block</span>; } `
    ],
    inline: [
      'inline: solo ocupa el espacio de su contenido, va en línea',
      `<span class="d-inline">A — inline</span><span class="d-inline">B — inline</span><span class="d-inline">C — inline</span>`,
      '<strong>inline</strong>: span, a, strong → van en línea. NO puedes darles width/height.',
      `<span class="cs-sel">.elemento</span> { <span class="cs-prop">display</span>: <span class="cs-val">inline</span>; } `
    ],
    'inline-block': [
      'inline-block: va en línea PERO acepta width y height',
      `<div class="d-inlineblock">A</div><div class="d-inlineblock">B</div><div class="d-inlineblock">C</div>`,
      '<strong>inline-block</strong>: lo mejor de ambos mundos → va en línea y acepta ancho/alto.',
      `<span class="cs-sel">.elemento</span> { <span class="cs-prop">display</span>: <span class="cs-val">inline-block</span>; } `
    ],
    none: [
      'none: el elemento desaparece completamente del documento',
      `<div class="d-block">Elemento A — visible</div><div class="d-block" style="display:none">Elemento B — display:none (no está)</div><div class="d-block">Elemento C — visible (B no ocupa espacio)</div>`,
      '<strong>none</strong>: elimina el elemento visualmente Y del flujo. Diferente a <code>visibility: hidden</code> que oculta pero mantiene el espacio.',
      `<span class="cs-sel">.elemento</span> { <span class="cs-prop">display</span>: <span class="cs-val">none</span>; } `
    ],
  };
  
  label.textContent = hints[val][0];
  area.innerHTML = hints[val][1];
  hint.innerHTML = hints[val][2];
  code.innerHTML = hints[val][3];
  
  animateDemo('display-demo-area');
}

function setTA(val, btn) {
  activateValBtn(btn);
  document.getElementById('ta-demo').style.textAlign = val;
  document.getElementById('ta-code').innerHTML = `<span class="cs-sel">p</span> { <span class="cs-prop">text-align</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('ta-demo');
}

function setVA(val, btn) {
  activateValBtn(btn);
  document.getElementById('va-box').style.verticalAlign = val;
  document.getElementById('va-code').innerHTML = `<span class="cs-sel">span</span> { <span class="cs-prop">display</span>: <span class="cs-val">inline-block</span>; <span class="cs-prop">vertical-align</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('va-box');
}

function setLH(val, btn) {
  activateValBtn(btn);
  document.getElementById('lh-demo').style.lineHeight = val;
  document.getElementById('lh-code').innerHTML = `<span class="cs-sel">p</span> { <span class="cs-prop">line-height</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('lh-demo');
}

function setPos(val, btn) {
  activateValBtn(btn);
  document.getElementById('pos-target').style.position = val;

  const hints = {
    'static': '<strong>static</strong>: flujo normal, ignora top/left/right/bottom.',
    'relative': '<strong>relative</strong>: se mueve relativo a su posición original usando top/left. No rompe el flujo de los demás.',
    'absolute': '<strong>absolute</strong>: sale del flujo normal y se posiciona respecto a su ancestro posicionado más cercano.',
    'sticky': '<strong>sticky</strong>: actúa como relative, pero se "pega" al hacer scroll cuando alcanza su offset (top: 20px).'
  };

  document.getElementById('pos-hint').innerHTML = hints[val];
  document.getElementById('pos-code').innerHTML = `<span class="cs-sel">.elemento</span> { <span class="cs-prop">position</span>: <span class="cs-val">${val}</span>; <span class="cs-prop">top</span>: <span class="cs-val">20px</span>; <span class="cs-prop">left</span>: <span class="cs-val">20px</span>; }`;
  animateDemo('pos-target');
}

function setZ(val, btn) {
  activateValBtn(btn);
  document.getElementById('z-target').style.zIndex = val;
  document.getElementById('z-code').innerHTML = `<span class="cs-sel">.elemento</span> { <span class="cs-prop">z-index</span>: <span class="cs-val">${val}</span>; }`;
  animateDemo('z-target');
}

// Inicialización de la visibilidad de propiedades
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.prop-btn, .section-label').forEach(el => {
    if (el.getAttribute('data-section') !== 'flexbox') el.style.display = 'none';
  });
});
