// ===== Вкладки =====
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.tab;

    tabButtons.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(panel => panel.classList.remove('active'));

    btn.classList.add('active');
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }
  });
});

// ===== CSS-генератор =====
const radiusRange = document.getElementById('radiusRange');
const radiusValueSpan = document.getElementById('radiusValue');
const textAlignSelect = document.getElementById('textAlignSelect');
const textDecorRadios = document.querySelectorAll('input[name="textDecor"]');
const previewBox = document.getElementById('previewBox');
const cssOutput = document.getElementById('cssOutput');

function getCurrentTextDecoration() {
  const checked = document.querySelector('input[name="textDecor"]:checked');
  return checked ? checked.value : 'none';
}

function updatePreview() {
  const radius = Number(radiusRange.value);
  const align = textAlignSelect.value;
  const decor = getCurrentTextDecoration();

  previewBox.style.borderRadius = radius + 'px';
  previewBox.style.textAlign = align;
  previewBox.style.textDecoration = decor;

  radiusValueSpan.textContent = radius;

  const cssCode =
`/* Згенерований стиль */ 
.my-box {
  border-radius: ${radius}px;
  text-align: ${align};
  text-decoration: ${decor};
}`;

  cssOutput.textContent = cssCode;
}

if (radiusRange && textAlignSelect && previewBox && cssOutput) {
  radiusRange.addEventListener('input', updatePreview);
  textAlignSelect.addEventListener('change', updatePreview);
  textDecorRadios.forEach(radio => {
    radio.addEventListener('change', updatePreview);
  });

  // початкова ініціалізація
  updatePreview();
}
