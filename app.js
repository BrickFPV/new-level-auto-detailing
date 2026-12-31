(() => {
  'use strict';

  const PHONE = '+17273034638';
  const EMAIL = 'newlevelautodetailingllc@gmail.com';

  const STAGE_ITEMS = [
    {
      img: 'assets/full-detail.jpg',
      alt: 'Freshly washed and waxed blue sedan',
      title: 'Top-to-Bottom Foam Wash & Wax',
      desc: 'Removes Florida bug splatter, road tar, and salt film while laying down crisp wax protection.'
    },
    {
      img: 'assets/steam-cleaning.jpg',
      alt: 'Spotless freshly vacuumed car interior',
      title: 'Beach-Sand & Spill Cabin Reset',
      desc: 'Thorough vacuuming, trim wipe-downs, and crisp streak-free glass without greasy residue.'
    },
    {
      img: 'assets/paint-correction.jpg',
      alt: 'Glossy metallic blue car hood',
      title: 'Protected Deep Paint Gloss',
      desc: 'Leaves metallic and dark paint reflecting cleanly under bright Pinellas County sun.'
    },
    {
      img: 'assets/headlight-restoration.jpg',
      alt: 'Clean front bumper and clear headlight lens',
      title: 'Bug-Free Front End & Lenses',
      desc: 'Clears stubborn highway buildup on bumpers, grilles, and headlights.'
    }
  ];

  let vehicle = 'Sedan / Car';
  let service = 'Exterior Wash & Wax';

  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const stageImg = document.getElementById('stage-img');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');

  const vehicleBtns = Array.from(document.querySelectorAll('[data-vehicle]'));
  const serviceBtns = Array.from(document.querySelectorAll('[data-service]'));
  const cardPickBtns = Array.from(document.querySelectorAll('[data-pick-service]'));
  const modelInput = document.getElementById('vehicle-model');
  const previewEl = document.getElementById('quote-preview');
  const smsLink = document.getElementById('sms-link');
  const emailLink = document.getElementById('email-link');

  function updateQuote() {
    const model = modelInput ? modelInput.value.trim() : '';
    const vehicleText = model ? `${model} (${vehicle})` : vehicle;
    const msg = `Hi Larry, I'd like to book ${service} for my ${vehicleText}.`;

    if (previewEl) previewEl.textContent = msg;
    if (smsLink) smsLink.href = `sms:${PHONE}?&body=${encodeURIComponent(msg)}`;
    if (emailLink) {
      emailLink.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Detailing Request: ${service}`)}&body=${encodeURIComponent(msg)}`;
    }
    for (const btn of vehicleBtns) btn.setAttribute('aria-pressed', String(btn.dataset.vehicle === vehicle));
    for (const btn of serviceBtns) btn.setAttribute('aria-pressed', String(btn.dataset.service === service));
  }

  for (const btn of tabBtns) {
    btn.addEventListener('click', () => {
      const item = STAGE_ITEMS[Number(btn.dataset.tab)];
      if (!item) return;
      for (const other of tabBtns) other.setAttribute('aria-selected', String(other === btn));
      if (stageImg) { stageImg.src = item.img; stageImg.alt = item.alt; }
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageDesc) stageDesc.textContent = item.desc;
    });
  }

  for (const btn of vehicleBtns) btn.addEventListener('click', () => { vehicle = btn.dataset.vehicle; updateQuote(); });
  for (const btn of serviceBtns) btn.addEventListener('click', () => { service = btn.dataset.service; updateQuote(); });
  for (const btn of cardPickBtns) {
    btn.addEventListener('click', () => {
      service = btn.dataset.pickService;
      updateQuote();
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (modelInput) modelInput.addEventListener('input', updateQuote);

  updateQuote();
})();
