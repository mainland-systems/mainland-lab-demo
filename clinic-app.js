const SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyoiZsRemU1Du7XfzMuK_7z6Pm0h51NSo4rrtdk5h7bxsCf-aLkgMZOPXQIZHf7qZ4KRA/exec';

const TREATMENTS = [
  {
    id: 'consult',
    name: 'General Skin & Hair Consultation',
    category: 'Consultation',
    duration: '20 mins · In-Clinic',
    desc: 'Comprehensive dermatological evaluation by Dr. Surya & clinical team for acute or chronic skin, nail, and scalp conditions.',
    price: '₹400',
    priceSub: 'Consultation fee',
    chair: 'Dermoscopy / clinical skin & scalp exam plus clear diagnosis discussion.',
    recovery: 'Zero downtime; start prescribed topical or oral care the same day.',
    prep: 'Bring photos of past flare-ups and names of current creams or tablets.'
  },
  {
    id: 'peel',
    name: 'Medical Chemical Peel',
    category: 'Acne & Pigmentation',
    duration: '30 mins · Mild peeling 2–3 days',
    desc: 'Targeted dermatological exfoliation to improve active acne, post-acne marks, uneven tone, and melasma.',
    price: 'From ₹1,500',
    priceSub: 'Per session · Peel type post-eval',
    chair: 'Gentle cleansing, controlled peel application (mild tingling), neutralizer & SPF.',
    recovery: 'Mild dryness or light flaking for 48–72 hours; avoid harsh sun.',
    prep: 'Pause retinoids, scrubs, and salon facials 3 days before your visit.'
  },
  {
    id: 'hydrafacial',
    name: 'HydraFacial & Medi-Facial',
    category: 'Glow & Rejuvenation',
    duration: '45 mins · Zero downtime',
    desc: 'Deep pore cleansing, gentle extraction, and antioxidant hydration designed for dull, congested, or dehydrated skin.',
    price: 'From ₹2,500',
    priceSub: 'Per session',
    chair: 'Vortex cleansing, painless pore suction, peptide & hyaluronic infusion.',
    recovery: 'Immediate calm glow with zero redness or recovery window.',
    prep: 'Arrive with clean skin; avoid waxing or threading 48 hours prior.'
  },
  {
    id: 'acne-scar',
    name: 'Acne & Scar Revision Protocol',
    category: 'Acne & Pigmentation',
    duration: '30–45 mins · Custom plan',
    desc: 'Combination medical therapy, microneedling, or resurfacing tailored to stubborn breakouts and textural acne scars.',
    price: 'Post-Evaluation',
    priceSub: 'Quoted after skin assessment',
    chair: 'Topical numbing cream (25 mins) followed by targeted collagen-induction passes.',
    recovery: 'Pinkness for 24–48 hours; gentle barrier moisturizer & sunscreen only.',
    prep: 'Avoid active exfoliating acids 4 days prior; inform doctor of cold sores.'
  },
  {
    id: 'laser-hair',
    name: 'Laser Hair Reduction',
    category: 'Laser & Hair',
    duration: '20–45 mins · Zero downtime',
    desc: 'Medical-grade diode laser hair reduction for facial and body areas with cooling comfort and progressive reduction.',
    price: 'Post-Evaluation',
    priceSub: 'Single & package options',
    chair: 'Cooling gel applied; quick chilled-tip laser pulses with minimal snap sensation.',
    recovery: 'Mild follicular warmth for 2–4 hours; resume normal routine right away.',
    prep: 'Shave target area 24 hours before session; never wax or epilate beforehand.'
  },
  {
    id: 'prp',
    name: 'PRP Hair & Skin Therapy',
    category: 'Laser & Hair',
    duration: '45 mins · Minimal downtime',
    desc: 'Platelet-rich plasma growth factor therapy supporting hair follicle density in thinning areas and skin rejuvenation.',
    price: 'Post-Evaluation',
    priceSub: 'Session plan after scalp exam',
    chair: 'Small blood draw, sterile centrifuge separation, and micro-infusion into scalp/skin.',
    recovery: 'Mild scalp tenderness for 24 hours; wash hair gently the next morning.',
    prep: 'Hydrate well and eat a light meal before your appointment; skip hair oil.'
  },
  {
    id: 'pigmentation',
    name: 'Pigmentation & Tan Correction',
    category: 'Acne & Pigmentation',
    duration: '30 mins · Gentle recovery',
    desc: 'Targeted brightening peels and medical barrier therapy for sun tan, dark patches, and perioral pigmentation.',
    price: 'From ₹1,800',
    priceSub: 'Per session',
    chair: 'Wood’s lamp / pigment depth check followed by melanin-regulating therapy.',
    recovery: 'No social downtime; strict broad-spectrum SPF reapplication required.',
    prep: 'Avoid direct beach/midday sun exposure for 48 hours before treatment.'
  },
  {
    id: 'wart-mole',
    name: 'Wart, Skin Tag & Mole Removal',
    category: 'Glow & Rejuvenation',
    duration: '25 mins · Local numbing',
    desc: 'Precision radiofrequency or minor dermatological removal of benign skin tags, warts, and raised lesions.',
    price: 'Post-Evaluation',
    priceSub: 'Depends on lesion count & size',
    chair: 'Local numbing applied so removal is comfortable, followed by antiseptic ointment.',
    recovery: 'Tiny pinpoint scab forms and falls off naturally in 5–7 days.',
    prep: 'Do not apply home wart acids or herbal pastes before clinical evaluation.'
  }
];

const PETAL_COUNT = 12;

const PETAL_SVG_AMBIENT = `
  <svg viewBox="-320 -170 640 820" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g id="marigoldUnfurlGroup">
      ${Array.from({ length: PETAL_COUNT }, (_, i) => {
        const fill = i % 2 === 0 ? '#F8B817' : '#E88A1A';
        return `<path class="unfurl-petal" data-index="${i}" d="M0,-124 C28,-86 32,-34 0,-8 C-32,-34 -28,-86 0,-124 Z" fill="${fill}" fill-opacity="0.88" />`;
      }).join('')}
      <circle id="marigoldCore" cx="0" cy="0" r="22" fill="#FAF7F2" stroke="#E88A1A" stroke-width="2.2" />
    </g>
  </svg>
`;

const PETAL_CORNER_SVG = `
  <svg class="card-petal" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="translate(82,18)">
      <path d="M0,0 C-18,4 -32,18 -36,36 C-18,32 -4,18 0,0 Z" fill="#F8B817"/>
      <path d="M0,0 C-8,20 -8,40 2,54 C12,38 12,18 0,0 Z" fill="#E88A1A"/>
      <path d="M0,0 C-22,-6 -42,-4 -54,8 C-38,16 -18,14 0,0 Z" fill="#E88A1A"/>
    </g>
  </svg>
`;

const STORAGE_KEY = 'marigold_selected_services_v1';

function loadSelectedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set(['consult']);
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) && arr.length ? arr : ['consult']);
  } catch (_) {
    return new Set(['consult']);
  }
}

function saveSelectedIds(setObj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(setObj)));
  } catch (_) {}
}

function sanitizeSheetCell(val) {
  const str = String(val ?? '').trim();
  if (/^[=+\-@\t\r]/.test(str)) return "'" + str;
  return str;
}

const selectedIds = loadSelectedIds();
const expandedRealityIds = new Set();
let petalPulseBoost = 0;
let pulseFrameId = null;

function triggerPetalPulse() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  petalPulseBoost = 1;
  if (pulseFrameId) cancelAnimationFrame(pulseFrameId);

  function decayPulse() {
    petalPulseBoost *= 0.88;
    if (window.__marigoldUpdateUnfurl) window.__marigoldUpdateUnfurl();
    if (petalPulseBoost > 0.015) {
      pulseFrameId = requestAnimationFrame(decayPulse);
    } else {
      petalPulseBoost = 0;
      if (window.__marigoldUpdateUnfurl) window.__marigoldUpdateUnfurl();
    }
  }

  pulseFrameId = requestAnimationFrame(decayPulse);
}

function toggleSelect(id, onAfterChange) {
  if (selectedIds.has(id)) {
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
  }
  saveSelectedIds(selectedIds);
  if (typeof onAfterChange === 'function') onAfterChange();
  updateStickyBar();
  triggerPetalPulse();
}

function updateStickyBar() {
  const stickyBar = document.getElementById('stickyBar');
  if (!stickyBar) return;
  const chosen = TREATMENTS.filter(t => selectedIds.has(t.id));
  if (!chosen.length) {
    stickyBar.classList.add('hidden');
    return;
  }
  stickyBar.classList.remove('hidden');
  document.getElementById('stickyCount').textContent = `${chosen.length} Service${chosen.length > 1 ? 's' : ''} Selected`;
  document.getElementById('stickyNames').textContent = chosen.map(c => c.name).join(' · ');
}

function renderCatalog({
  limit = null,
  filterCat = 'All',
  query = '',
  containerId = 'treatmentGrid',
  countId = null
} = {}) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  const q = query.toLowerCase().trim();
  const matched = TREATMENTS.filter(t => {
    const matchesCat = filterCat === 'All' || t.category === filterCat;
    const matchesSearch = !q ||
      t.name.toLowerCase().includes(q) ||
      t.desc.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.chair.toLowerCase().includes(q) ||
      t.prep.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const visible = typeof limit === 'number' ? matched.slice(0, limit) : matched;

  if (countId) {
    const countEl = document.getElementById(countId);
    if (countEl) {
      countEl.textContent = matched.length === 0
        ? '0 matching treatments'
        : `Showing ${visible.length} of ${matched.length} treatment${matched.length === 1 ? '' : 's'}`;
    }
  }

  if (!visible.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:28px;background:var(--surface);border:1px solid var(--border);border-radius:10px;text-align:center;color:var(--ink-muted);">
      No matching treatments found. You can still request a <a href="book.html" style="color:var(--espresso);font-weight:700;text-decoration:underline;">General Skin &amp; Hair Consultation</a>.
    </div>`;
    return;
  }

  grid.innerHTML = visible.map(t => {
    const isSelected = selectedIds.has(t.id);
    const isOpen = expandedRealityIds.has(t.id);
    return `
      <article class="t-card ${isSelected ? 'selected' : ''}">
        ${PETAL_CORNER_SVG}
        <div>
          <div class="t-meta">
            <span class="t-cat">${t.category}</span>
            <span class="t-time">${t.duration}</span>
          </div>
          <h3>${t.name}</h3>
          <p class="t-desc">${t.desc}</p>

          <button type="button" class="reality-toggle" data-reality-id="${t.id}" aria-expanded="${isOpen}">
            ${isOpen ? '▾ Hide 3-Stage Visit Guide' : '▸ What to Expect & Prep (3 Stages)'}
          </button>

          <div class="reality-strip ${isOpen ? '' : 'hidden'}">
            <div class="reality-step">
              <span class="reality-tag">In the Chair</span>
              <span class="reality-val">${t.chair}</span>
            </div>
            <div class="reality-step">
              <span class="reality-tag">72-Hr Window</span>
              <span class="reality-val">${t.recovery}</span>
            </div>
            <div class="reality-step">
              <span class="reality-tag">Before Visit</span>
              <span class="reality-val">${t.prep}</span>
            </div>
          </div>
        </div>
        <div class="t-footer">
          <div class="t-price">
            <strong>${t.price}</strong>
            <span>${t.priceSub}</span>
          </div>
          <button type="button" class="btn-select" data-select-id="${t.id}">
            ${isSelected ? '✓ Selected' : '+ Select'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.onclick = (e) => {
    const selectBtn = e.target.closest('[data-select-id]');
    if (selectBtn) {
      const id = selectBtn.getAttribute('data-select-id');
      toggleSelect(id, () => renderCatalog({ limit, filterCat, query, containerId, countId }));
      return;
    }
    const realityBtn = e.target.closest('[data-reality-id]');
    if (realityBtn) {
      const id = realityBtn.getAttribute('data-reality-id');
      if (expandedRealityIds.has(id)) {
        expandedRealityIds.delete(id);
      } else {
        expandedRealityIds.add(id);
      }
      renderCatalog({ limit, filterCat, query, containerId, countId });
    }
  };
}

function initScrollPetal() {
  const ambient = document.getElementById('ambientPetal');
  if (!ambient) return;
  ambient.innerHTML = PETAL_SVG_AMBIENT;

  const petals = Array.from(ambient.querySelectorAll('.unfurl-petal'));
  const core = ambient.querySelector('#marigoldCore');
  const total = petals.length || PETAL_COUNT;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ticking = false;

  function updateUnfurl() {
    ticking = false;
    const maxScroll = 720;
    const raw = reducedMotion ? 0 : Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

    // Center circle vanishes right away as you scroll
    if (core) {
      const coreOpacity = Math.max(0, 1 - raw * 5);
      const coreScale = Math.max(0.01, 1 - raw * 0.95);
      core.setAttribute('transform', `scale(${coreScale.toFixed(3)})`);
      core.setAttribute('opacity', coreOpacity.toFixed(2));
      core.style.visibility = coreOpacity <= 0.02 ? 'hidden' : 'visible';
    }

    petals.forEach((petal, idx) => {
      // Sequential one-by-one follow along the path (no left/right twin drop)
      const seq = idx / Math.max(total - 1, 1);
      const delay = seq * 0.34;
      const localRaw = Math.min(Math.max((raw - delay) / (1 - delay), 0), 1);
      const t = 1 - Math.pow(1 - localRaw, 2.0);

      // Single flowing ribbon: S-bend along the descent + smooth sequential spacing
      const sCurveX = Math.sin(t * Math.PI * 2) * 48 * t + (seq - 0.5) * 34 * t;
      const flowY = 440 * t - seq * 22 * t;

      const baseAngle = idx * (360 / total);
      const rot = baseAngle + t * 42;
      const petalScale = 1 + t * 1.05 + petalPulseBoost * 0.18;

      petal.setAttribute(
        'transform',
        `translate(${sCurveX.toFixed(2)}, ${flowY.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${petalScale.toFixed(3)})`
      );
    });
  }

  window.__marigoldUpdateUnfurl = updateUnfurl;
  updateUnfurl();

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateUnfurl);
      ticking = true;
    }
  }, { passive: true });
}