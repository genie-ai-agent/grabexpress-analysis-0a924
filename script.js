import {
  FACTS, FINANCIALS, TIMELINE, HOW_IT_WORKS, SERVICE_TIERS,
  DRIVER_PATH, ECONOMICS, DELIVERY_SPEED, COMPETITION, TENSIONS, SOURCES
} from './data.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Snapshot
const snapColors = ['var(--mint)','var(--yellow)','var(--pink)','var(--blue)','var(--mint)','var(--yellow)','var(--pink)','var(--blue)','var(--mint)'];
const snapEntries = [
  ['Service launched in VN', FACTS.founded],
  ['Parent company', FACTS.parent],
  ['Driver-partners (VN)', FACTS.driverPartnersVN],
  ['Primary vehicle', FACTS.primaryVehicle],
  ['Coverage', FACTS.cities],
  ['Pickup fee', FACTS.pickupFee],
  ['Max parcel weight', FACTS.maxWeight],
  ['Max dimension', FACTS.maxDimension],
  ['Insurance ceiling', FACTS.insurance],
];
$('#snap-grid').innerHTML = snapEntries.map(([k,v], i) => `
  <dl class="snap-card" style="--snap-color:${snapColors[i % snapColors.length]}">
    <dt>${esc(k)}</dt>
    <dd>${esc(v)}</dd>
  </dl>`).join('');

// How it works
$('#how-steps').innerHTML = HOW_IT_WORKS.map(s => `
  <li class="how-step">
    <div class="num">${esc(s.n)}</div>
    <div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.body)}</p>
    </div>
  </li>`).join('');

// Tiers
$('#tiers').innerHTML = SERVICE_TIERS.map(t => `
  <div class="tier tier-${esc(t.color)}">
    <h3>${esc(t.tier)}</h3>
    <div class="meta"><b>Vehicle →</b> ${esc(t.vehicle)}</div>
    <div class="meta"><b>ETA →</b> ${esc(t.eta)}</div>
    <div class="meta"><b>Range →</b> ${esc(t.range)}</div>
    <p class="notes">${esc(t.notes)}</p>
  </div>`).join('');

// Driver path
$('#driver-path').innerHTML = DRIVER_PATH.map(d => `
  <div class="driver-step">
    <div class="label">${esc(d.step)}</div>
    <div class="detail">${esc(d.detail)}</div>
  </div>`).join('');

// Economics
$('#econ-list').innerHTML = [
  ['Take rate', ECONOMICS.takeRate],
  ['Top earners', ECONOMICS.topEarners],
  ['Reported median', ECONOMICS.median],
  ['Costs borne by driver', ECONOMICS.costs],
  ['Legal classification', ECONOMICS.classification],
].map(([k,v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('');

// Speed
$('#speed-grid').innerHTML = DELIVERY_SPEED.map(s => `
  <div class="speed-card">
    <div class="metric">${esc(s.metric)}</div>
    <div class="value">${esc(s.value)}</div>
    <p class="detail">${esc(s.detail)}</p>
  </div>`).join('');

// Money
$('#money-grid').innerHTML = FINANCIALS.map(f => `
  <div class="money-card">
    <div class="label">${esc(f.label)}</div>
    <div class="value">${esc(f.value)}</div>
    <span class="delta">${esc(f.delta)}</span>
  </div>`).join('');

// Timeline
$('#timeline').innerHTML = TIMELINE.map(t => `
  <li class="tl-row">
    <div class="tl-year">${esc(t.year)}</div>
    <div class="tl-event">${esc(t.event)}</div>
  </li>`).join('');

// Competition
$('#comp-grid').innerHTML = COMPETITION.map(c => `
  <div class="comp-card">
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.share)}</p>
  </div>`).join('');

// Tensions
$('#tensions').innerHTML = TENSIONS.map(t => `
  <div class="tension">
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.body)}</p>
  </div>`).join('');

// Sources
$('#sources').innerHTML = SOURCES.map(s => `
  <li><a href="${esc(s.url)}" target="_blank" rel="noopener"><span>${esc(s.label)}</span><em>${esc(new URL(s.url).hostname)}</em></a></li>`).join('');
