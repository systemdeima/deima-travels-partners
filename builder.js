/* Deima Travels Partners · trip builder for agencies.
   Adapted from the Deima Travels B2C trip builder: 6 steps, live request card, saved on this device.
   Text is written in English and translated through window.DTB_XL ({ English: [ko, ja, da, he] }).
   Requests go out through DeimaQuote (quote.js): the Power Automate quote flow and a Travels file in Deima One. */
(function () {
  const LI = { ko: 0, ja: 1, da: 2, he: 3 };
  const lg = () => document.documentElement.lang || 'en';
  const L = (s, v) => {
    const i = LI[lg()], x = window.DTB_XL && window.DTB_XL[s];
    let out = i != null && x && x[i] ? x[i] : s;
    if (v) Object.keys(v).forEach((k) => { out = out.split('{' + k + '}').join(v[k]); });
    return out;
  };
  const LOC = { en: 'en-GB', ko: 'ko-KR', ja: 'ja-JP', da: 'da-DK', he: 'he-IL' };
  const pn = (p) => (window.DTP && p.site ? window.DTP(p.site) : L(p.name));

  const INT = { culture: 'Culture & heritage', wildlife: 'Wildlife & safari', beach: 'Beaches & ocean', tea: 'Tea & hill country', nature: 'Nature & hiking', adventure: 'Adventure & surf', wellness: 'Wellness & Ayurveda', food: 'Food & local life', temples: 'Temples & pilgrimage' };
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], DRY_WS = [12, 1, 2, 3, 4], EAST = [5, 6, 7, 8, 9], TRI = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  /* id, name, site place key (for translated names), region, lat, lon, description, tags, best months, activities */
  const P = [
    ['negombo', 'Negombo', 'Negombo', 'West coast', 7.21, 79.84, 'Beach town 20 minutes from the airport, handy for the first or last night.', ['beach', 'food'], DRY_WS, [['Lagoon boat ride', 'nature'], ['Fish market visit', 'food'], ['Dutch canal tour', 'culture']]],
    ['colombo', 'Colombo', 'Colombo', 'West coast', 6.93, 79.85, 'The capital: busy markets, colonial streets and a lively food scene.', ['food', 'culture'], DRY_WS, [['Pettah market walk', 'food'], ['Gangaramaya Temple', 'temples'], ['Galle Face Green at sunset', 'food'], ['National Museum', 'culture']]],
    ['bentota', 'Bentota', 'Bentota', 'West coast', 6.42, 80.00, 'Long beach with river safaris, water sports and Ayurveda resorts.', ['beach', 'wellness', 'adventure'], DRY_WS, [['Madu River boat safari', 'nature'], ['Water sports', 'adventure'], ['Ayurveda treatment', 'wellness']]],
    ['galle', 'Galle', 'Galle', 'South coast', 6.03, 80.22, 'A walled Dutch fort town of cafés, boutiques and ocean ramparts.', ['culture', 'beach', 'food'], DRY_WS, [['Galle Fort walking tour', 'culture'], ['Maritime Museum', 'culture'], ['Stilt fishermen at Koggala', 'beach'], ['Turtle hatchery', 'wildlife'], ['Cooking class', 'food']]],
    ['mirissa', 'Mirissa & Weligama', 'Mirissa', 'South coast', 5.95, 80.47, 'Palm-lined beaches, whale watching and easy beginner surf.', ['beach', 'wildlife', 'adventure'], DRY_WS, [['Whale watching', 'wildlife'], ['Beginner surf lesson', 'adventure'], ['Coconut Tree Hill', 'beach']]],
    ['tangalle', 'Tangalle', 'Tangalle', 'South coast', 6.02, 80.79, 'Wide, quiet beaches and turtle nesting at Rekawa.', ['beach', 'wellness'], DRY_WS, [['Rekawa turtle watch', 'wildlife'], ['Mulkirigala rock temple', 'temples'], ['Beach yoga', 'wellness']]],
    ['udawalawe', 'Udawalawe', 'Udawalawe', 'South', 6.47, 80.89, 'Open grasslands with large elephant herds.', ['wildlife'], ALL, [['Udawalawe jeep safari', 'wildlife'], ['Elephant Transit Home', 'wildlife']]],
    ['yala', 'Yala', 'Yala', 'South', 6.37, 81.52, "Sri Lanka's best-known safari park for leopards, elephants and birds.", ['wildlife', 'nature'], [2, 3, 4, 5, 6, 7], [['Yala jeep safari', 'wildlife'], ['Bundala bird safari', 'wildlife'], ['Kataragama temple', 'temples']]],
    ['ella', 'Ella', 'Ella', 'Hill country', 6.87, 81.05, "Mountain village of the Nine Arches Bridge, Little Adam's Peak and scenic train rides.", ['tea', 'nature', 'adventure'], [12, 1, 2, 3, 4], [['Nine Arches Bridge', 'culture'], ["Little Adam's Peak hike", 'nature'], ['Scenic train ride', 'tea'], ['Ravana Falls', 'nature']]],
    ['nuwaraeliya', 'Nuwara Eliya', 'Nuwara Eliya', 'Hill country', 6.97, 80.78, 'Cool tea town with colonial bungalows and Horton Plains nearby.', ['tea', 'nature'], [1, 2, 3, 4], [['Tea estate and factory tour', 'tea'], ["Horton Plains & World's End hike", 'nature'], ['Gregory Lake', 'nature']]],
    ['kandy', 'Kandy', 'Kandy', 'Hill country', 7.29, 80.63, 'The hill capital: Temple of the Tooth, Kandyan dancing and botanical gardens.', ['culture', 'temples', 'tea', 'food'], [12, 1, 2, 3, 4], [['Temple of the Tooth Relic', 'temples'], ['Peradeniya Botanical Garden', 'nature'], ['Kandyan dance show', 'culture'], ['Spice garden visit', 'food'], ['Tea factory visit', 'tea']]],
    ['dambulla', 'Dambulla', 'Dambulla', 'Cultural Triangle', 7.86, 80.65, 'Cave temples filled with ancient paintings and Buddha statues.', ['temples', 'culture'], TRI, [['Dambulla Cave Temple', 'temples'], ['Golden Temple', 'temples'], ['Fruit and vegetable market', 'food']]],
    ['sigiriya', 'Sigiriya', 'Sigiriya', 'Cultural Triangle', 7.957, 80.76, 'The Lion Rock fortress, Pidurangala sunrise hike and village life around the lakes.', ['culture', 'nature', 'adventure'], TRI, [['Sigiriya Rock Fortress', 'culture'], ['Pidurangala Rock hike', 'nature'], ['Sigiriya Museum', 'culture'], ['Village tour and cooking demo', 'food']]],
    ['minneriya', 'Minneriya', '', 'Cultural Triangle', 8.03, 80.90, 'National park known for elephant gatherings in the dry season.', ['wildlife', 'nature'], [6, 7, 8, 9, 10], [['Elephant jeep safari', 'wildlife'], ['Hurulu Eco Park safari', 'wildlife']]],
    ['polonnaruwa', 'Polonnaruwa', 'Polonnaruwa', 'Cultural Triangle', 7.94, 81.00, 'Medieval royal capital with the stone Buddhas of Gal Vihara.', ['culture', 'temples'], TRI, [['Gal Vihara', 'temples'], ['Royal Palace ruins', 'culture'], ['Cycling the ancient city', 'adventure']]],
    ['anuradhapura', 'Anuradhapura', 'Anuradhapura', 'Cultural Triangle', 8.31, 80.40, 'Sacred ancient city of giant stupas and the Sri Maha Bodhi tree.', ['temples', 'culture'], TRI, [['Sri Maha Bodhi', 'temples'], ['Ruwanwelisaya stupa', 'temples'], ['Cycling the ruins', 'adventure']]],
    ['wilpattu', 'Wilpattu', 'Wilpattu', 'North-west', 8.43, 80.00, 'The largest national park, known for leopards and natural lakes.', ['wildlife', 'nature'], [2, 3, 4, 5, 6, 7, 8, 9, 10], [['Wilpattu jeep safari', 'wildlife']]],
    ['trinco', 'Trincomalee', '', 'East coast', 8.59, 81.21, 'Quiet beaches, Pigeon Island snorkelling and whale watching in season.', ['beach', 'temples', 'adventure'], EAST, [['Pigeon Island snorkelling', 'beach'], ['Koneswaram Temple', 'temples'], ['Whale watching', 'wildlife']]],
    ['pasikudah', 'Pasikudah', '', 'East coast', 7.92, 81.56, 'A shallow, calm bay that suits families and swimmers.', ['beach', 'wellness'], EAST, [['Swimming and snorkelling', 'beach'], ['Batticaloa lagoon trip', 'nature']]],
    ['arugam', 'Arugam Bay', '', 'East coast', 6.84, 81.83, 'Surf town with long right-hand breaks and lagoon safaris.', ['adventure', 'beach'], [4, 5, 6, 7, 8, 9, 10], [['Surf lesson', 'adventure'], ['Kumana lagoon safari', 'wildlife'], ['Elephant Rock sunset', 'nature']]],
    ['jaffna', 'Jaffna', '', 'North', 9.66, 80.02, 'Tamil culture, Hindu temples, island ferries and distinctive food.', ['culture', 'temples', 'food'], TRI, [['Nallur Kandaswamy Temple', 'temples'], ['Jaffna Fort', 'culture'], ['Ferry to Delft Island', 'adventure'], ['Jaffna crab curry', 'food']]]
  ].map((a) => ({ id: a[0], name: a[1], site: a[2], reg: a[3], lat: a[4], lon: a[5], desc: a[6], tags: a[7], best: a[8], acts: a[9] }));
  const PB = Object.fromEntries(P.map((p) => [p.id, p]));
  /* site place names (tour stops) to builder stops */
  const SITE = { 'Negombo': 'negombo', 'Colombo': 'colombo', 'Bentota': 'bentota', 'Galle': 'galle', 'Mirissa': 'mirissa', 'Southern Coast': 'mirissa', 'Tangalle': 'tangalle', 'Udawalawe': 'udawalawe', 'Yala': 'yala', 'Yala Coast': 'yala', 'Hambantota': 'yala', 'Ella': 'ella', 'Haputale': 'ella', 'Nuwara Eliya': 'nuwaraeliya', 'Horton Plains': 'nuwaraeliya', 'Kandy': 'kandy', 'Matale': 'kandy', 'Dambulla': 'dambulla', 'Sigiriya': 'sigiriya', 'Polonnaruwa': 'polonnaruwa', 'Anuradhapura': 'anuradhapura', 'Wilpattu': 'wilpattu' };
  const AIR = { lat: 7.18, lon: 79.88 };
  const LAB = { sigiriya: 'u', dambulla: 'l', pasikudah: 'd', negombo: 'l', polonnaruwa: 'r', minneriya: 'u', colombo: 'l', kandy: 'r', nuwaraeliya: 'l', ella: 'r' };
  const K = 150, CX = Math.cos(7.8 * Math.PI / 180);
  const X = (lon) => (lon - 79.5) * K * CX + 10, Y = (lat) => (9.95 - lat) * K + 10;
  const COUNTRIES = [['South Korea', 'KOR', '+82'], ['Japan', 'JPN', '+81'], ['Denmark', 'DNK', '+45'], ['Israel', 'ISR', '+972'], ['China', 'CHN', '+86'], ['India', 'IND', '+91'], ['United Kingdom', 'GBR', '+44'], ['Germany', 'DEU', '+49'], ['France', 'FRA', '+33'], ['Netherlands', 'NLD', '+31'], ['Sweden', 'SWE', '+46'], ['Norway', 'NOR', '+47'], ['Russia', 'RUS', '+7'], ['Australia', 'AUS', '+61'], ['United States', 'USA', '+1'], ['United Arab Emirates', 'ARE', '+971'], ['Maldives', 'MDV', '+960'], ['Sri Lanka', 'LKA', '+94'], ['Other', '—', '']];
  const STAY = [['Luxury', 'Top resorts and heritage hotels'], ['Premium', 'Well-known 4–5★ hotels'], ['Boutique', 'Small, characterful places'], ['Comfort', 'Good value, comfortable'], ['Mix it up', 'Let Deima choose per stop']];
  const PACE = [['Relaxed', 'Fewer stops, longer stays · about 3 nights per stop', 3], ['Balanced', 'A good mix · about 2 nights per stop', 2], ['See it all', 'More places, shorter stays · about 1 night per stop', 1]];
  const MEALS = [['BB', 'Bed & breakfast', 'BB'], ['HB', 'Half board', 'Breakfast + dinner'], ['FB', 'Full board', 'All three meals'], ['AI', 'All inclusive', 'Where the hotel offers it']];
  const LANGS = ['English', 'Korean', 'Japanese', 'Danish', 'Hebrew', 'Chinese', 'German', 'French', 'Russian', 'Hindi', 'Arabic', 'Italian', 'Spanish'];
  const TYPES = ['Holiday', 'Honeymoon', 'Family', 'Group tour', 'Incentive', 'Wildlife', 'Pilgrimage', 'Adventure'];
  const STEPS = ['When & who', 'Travel style', 'Route', 'Stay & extras', 'Your agency', 'Review'];
  const HOTEL_ANY = 'Let Deima choose the best fit';
  const KEY = 'deima-partner-trip-v1';
  const fresh = () => ({ step: 0, max: 0, type: 'Holiday', date: '', nights: 7, adults: 2, kids: 0, ints: [], stay: 'Premium', pace: 'Balanced', route: [], sel: null, meals: 'HB', rooms: null, lang: 'English', flights: false, flyFrom: '', visa: true, cur: 'USD', budget: '', notes: '', agency: '', name: '', email: '', cc: '+82', phone: '', waSame: true, wa: '', from: '', nat: '', cref: '', reach: 'Email', consent: false, sent: false });
  let S = fresh();
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && typeof v === 'object') S = Object.assign(fresh(), v, { sent: false, busy: false, stat: null, ref: '' }); } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* helpers */
  const month = () => (S.date ? Number(S.date.slice(5, 7)) : (new Date().getMonth() + 1));
  const monName = (m, f) => new Date(2026, m - 1, 15).toLocaleDateString(LOC[lg()] || 'en-GB', { month: f || 'long' });
  const fmtDate = (iso, add = 0, en) => { if (!iso) return '–'; const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + add); return d.toLocaleDateString(en ? 'en-GB' : (LOC[lg()] || 'en-GB'), { weekday: 'short', day: 'numeric', month: 'short' }); };
  const km = (a, b) => { const R = 6371, t = Math.PI / 180, dl = (b.lat - a.lat) * t, dn = (b.lon - a.lon) * t, h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * t) * Math.cos(b.lat * t) * Math.sin(dn / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 1.35); };
  const hrs = (k) => { const h = k / 38; return (h < 1 ? Math.max(0.5, Math.round(h * 2) / 2) : Math.round(h * 2) / 2) + L('h'); };
  const score = (p) => p.tags.filter((t) => S.ints.includes(t)).length + (p.best.includes(month()) ? 1 : 0);
  const matches = () => P.map((p) => [p, score(p)]).filter((x) => x[1] >= 2).sort((a, b) => b[1] - a[1]).slice(0, 6).map((x) => x[0]);
  const planned = () => S.route.reduce((a, r) => a + r.n, 0);
  const rooms = () => S.rooms || { s: 0, d: Math.ceil(S.adults / 2), t: 0 };
  const transportEn = () => { const n = S.adults + S.kids; return n <= 3 ? 'Car with a chauffeur guide' : n <= 6 ? 'Van with a chauffeur guide' : n <= 12 ? 'Mini-coach with a guide' : 'Coach with a guide'; };
  const ctry = () => COUNTRIES.find((c) => c[0] === S.from);
  const natc = () => COUNTRIES.find((c) => c[0] === S.nat);
  const inRoute = (id) => S.route.some((r) => r.id === id);
  const perStop = () => PACE.find((p) => p[0] === S.pace)[2];

  /* shell */
  const root = document.createElement('div'); root.className = 'tb'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
  const scrim = document.createElement('div'); scrim.className = 'tb-scrim'; scrim.hidden = true; scrim.addEventListener('click', () => close());
  document.body.appendChild(scrim); document.body.appendChild(root);
  const $ = (s) => root.querySelector(s);
  let lastFocus = null;
  function shell() {
    root.setAttribute('aria-label', L('Deima Travels partner trip builder'));
    root.innerHTML = `<div class="tb-top"><div class="tb-brand"><i>DT</i><div><b>Deima Travels</b><small>${L('PARTNER TRIP BUILDER')}</small></div></div><nav class="tb-steps" id="tbSteps" aria-label="${esc(L('Steps'))}"></nav><button class="tb-x" data-a="close" aria-label="${esc(L('Close trip builder'))}">×</button></div><div class="tb-body"><div class="tb-main" id="tbMain"></div><aside class="tb-aside" id="tbCard" aria-label="${esc(L('Request card'))}"></aside></div><div class="tb-foot"><button class="tb-btn ghost" data-a="back">${L('← Back')}</button><span id="tbHint" class="tb-hint"></span><button class="tb-btn" data-a="next" id="tbNext">${L('Next')}</button></div>`;
  }

  function stepsBar() { $('#tbSteps').innerHTML = STEPS.map((t, i) => `<button data-a="goto" data-i="${i}" class="${i === S.step ? 'cur' : i <= S.max ? 'done' : ''}" ${i > S.max ? 'disabled' : ''} ${i === S.step ? 'aria-current="step"' : ''}><span>${i < S.step || (i <= S.max && i !== S.step) ? '✓' : i + 1}</span><em>${L(t)}</em></button>`).join(''); }

  function card() {
    const c = ctry();
    $('#tbCard').innerHTML = `<div class="tb-tc"><div class="hd">${L('DEIMA TRAVELS · PARTNER REQUEST')}</div><div class="ft"><div><b>${c ? esc(c[1]) : '···'}</b><small>${esc(S.agency || L('Your agency'))}</small></div><span class="pl">✈</span><div class="r"><b>CMB</b><small>${esc(window.DTP ? window.DTP('Colombo') : 'Colombo')}</small></div></div><hr><dl><div><dt>${L('ARRIVE')}</dt><dd>${fmtDate(S.date)}</dd></div><div><dt>${L('NIGHTS')}</dt><dd>${S.nights}</dd></div><div><dt>${L('GUESTS')}</dt><dd>${S.adults}${S.kids ? ' + ' + S.kids : ''}</dd></div><div><dt>${L('STAY')}</dt><dd>${esc(L(S.stay))}</dd></div><div><dt>${L('TRIP')}</dt><dd>${esc(L(S.type))}</dd></div><div><dt>${L('MEALS')}</dt><dd>${S.meals}</dd></div></dl>${S.route.length ? `<div class="rt">${S.route.map((r, i) => `<span>${i + 1}. ${esc(pn(PB[r.id]))}</span>`).join('')}</div>` : ''}<div class="bc"></div></div><p class="tc-note"><b>${L('Your request card')}</b> ${L('fills in as you go. Your progress is saved on this device.')}</p><p class="tc-note">${L('Nothing is booked here. The partner desk checks the plan and sends your agency a priced quotation.')}</p><button class="tb-pill" data-a="reset">${L('Start over')}</button>`;
  }

  const stepper = (label, sub, key, min, max) => `<div class="tb-step"><div><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div><div class="ctl"><button data-a="inc" data-k="${key}" data-d="-1" data-min="${min}" data-max="${max}" aria-label="${esc(L('Fewer') + ': ' + label)}">−</button><b>${key.includes('.') ? rooms()[key.split('.')[1]] : S[key]}</b><button data-a="inc" data-k="${key}" data-d="1" data-min="${min}" data-max="${max}" aria-label="${esc(L('More') + ': ' + label)}">+</button></div></div>`;
  const choice = (group, val, on, title, sub) => `<button class="tb-card" data-a="set" data-k="${group}" data-v="${esc(val)}" aria-pressed="${on}"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;
  const stepEy = (n) => `<p class="eyebrow">${L('Step {n} of 6', { n })}</p>`;

  /* step 1 */
  function s1() {
    const m = month(), good = P.filter((p) => p.best.includes(m)).map(pn);
    return `${stepEy(1)}<h2>${L('When does the group travel?')}</h2><p class="sub">${L('Set the arrival date, length of stay and group size for your guests.')}</p>
  <h4>${L('Type of trip')}</h4><div class="tb-chips">${TYPES.map((t) => `<button class="tb-chip" data-a="set" data-k="type" data-v="${t}" aria-pressed="${S.type === t}">${L(t)}</button>`).join('')}</div>
  <div class="tb-grid2" style="margin-top:18px"><label class="f">${L('Arrival date')}<input type="date" data-in="date" value="${esc(S.date)}" min="${new Date().toISOString().slice(0, 10)}"></label><div><span class="f" style="font-size:13px;font-weight:700">${L('Length of stay')}</span>${stepper(L('Nights'), L('{n} days', { n: S.nights + 1 }), 'nights', 1, 30)}</div>
  <div>${stepper(L('Adults'), L('12 years and over'), 'adults', 1, 300)}</div><div>${stepper(L('Children'), L('Under 12'), 'kids', 0, 100)}</div></div>
  <div class="tb-tip">${good.length > 2 ? `<b>${L('{m} is a good time for:', { m: monName(m) })}</b> ${good.join(', ')}.` : `<b>${monName(m)}:</b> ${L('few places are at their best this month. Deima will suggest the best mix for your dates.')}`} ${L('A rough guide.')}</div>`;
  }
  /* step 2 */
  function s2() {
    const best = matches();
    return `${stepEy(2)}<h2>${L('What should the trip feel like?')}</h2><p class="sub">${L('Your choices light up the best places on the map in the next step.')}</p>
  <h4>${L('Interests')} <em>${L('pick as many as you like')}</em></h4><div class="tb-chips">${Object.entries(INT).map(([k, v]) => `<button class="tb-chip" data-a="tog" data-k="ints" data-v="${k}" aria-pressed="${S.ints.includes(k)}">${L(v)}</button>`).join('')}</div>
  <h4>${L('Hotel style')}</h4><div class="tb-cards">${STAY.map((s) => choice('stay', s[0], S.stay === s[0], L(s[0]), L(s[1]))).join('')}</div>
  <h4>${L('Pace')}</h4><div class="tb-grid3">${PACE.map((p) => choice('pace', p[0], S.pace === p[0], L(p[0]), L(p[1]))).join('')}</div>
  ${best.length ? `<div class="tb-tip">✓ <b>${L('Best matches:')}</b> ${best.map(pn).join(', ')}.</div>` : `<div class="tb-tip">${L('Pick a few interests to see the best matches.')}</div>`}`;
  }
  /* step 3 */
  function mapSvg() {
    const pts = S.route.map((r) => PB[r.id]);
    const line = pts.length ? `<polyline points="${[AIR, ...pts, AIR].map((p) => `${X(p.lon).toFixed(1)},${Y(p.lat).toFixed(1)}`).join(' ')}" fill="none" stroke="#0B2B6B" stroke-width="2" stroke-dasharray="5 4" opacity=".75"/>` : '';
    const pins = P.map((p) => {
      const sc = score(p), cls = ['pin', sc >= 2 ? 'good' : '', inRoute(p.id) ? 'in' : '', S.sel === p.id ? 'sel' : ''].join(' ');
      const x = X(p.lon), y = Y(p.lat), lp = LAB[p.id] || (p.lon > 81.3 ? 'l' : 'r'), left = lp === 'l', ty = lp === 'u' ? y - 10 : lp === 'd' ? y + 17 : y + 4, tx = lp === 'u' || lp === 'd' ? x : left ? x - 10 : x + 10, ta = lp === 'u' || lp === 'd' ? 'middle' : left ? 'end' : 'start';
      return `<g class="${cls}" data-a="pick" data-v="${p.id}" tabindex="0" role="button" aria-label="${esc(pn(p))}${inRoute(p.id) ? ', ' + esc(L('in the route')) : ''}"><circle class="ring" cx="${x}" cy="${y}" r="${sc >= 2 ? 11 + sc * 2 : 0}"/><circle class="dot" cx="${x}" cy="${y}" r="6"/><text x="${tx}" y="${ty}" text-anchor="${ta}">${esc(pn(p).split(' &')[0])}</text></g>`;
    }).join('');
    return `<svg viewBox="0 0 380 630" role="img" aria-label="${esc(L('Map of Sri Lanka with places to visit'))}" direction="ltr"><path class="land" d="${window.LK_PATH || ''}"/>${line}<g><rect x="${X(AIR.lon) - 5}" y="${Y(AIR.lat) - 5}" width="10" height="10" rx="2" fill="#E8C46A" stroke="#0B2B6B"/><text x="${X(AIR.lon) - 9}" y="${Y(AIR.lat) + 16}" font-size="9.5" fill="#0B2B6B" font-weight="700">✈ CMB</text></g>${pins}</svg>`;
  }
  function detail() {
    const p = PB[S.sel]; if (!p) return '';
    const r = S.route.find((x) => x.id === p.id), m = month();
    return `<div class="tb-panel"><div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><div class="reg">${esc(L(p.reg).toUpperCase())}</div><h3>${esc(pn(p))}</h3></div>${r ? `<button class="tb-pill" data-a="remove" data-v="${p.id}">${L('Remove')}</button>` : `<button class="tb-btn" data-a="add" data-v="${p.id}">${L('+ Add to route')}</button>`}</div>
  <p style="margin:0">${esc(L(p.desc))}</p><div class="tb-tags">${p.tags.map((t) => `<span>${L(INT[t])}</span>`).join('')}</div>
  <h4>${L('Best months')} <em>${L('rough guide')}</em></h4><div class="tb-months">${Array.from({ length: 12 }, (_, i) => `<span class="${p.best.includes(i + 1) ? 'ok' : ''} ${i + 1 === m ? 'mnow' : ''}" title="${esc(monName(i + 1))}">${esc(monName(i + 1, 'narrow'))}</span>`).join('')}</div>
  ${p.best.includes(m) ? '' : `<div class="tb-tip tb-warn" style="margin-top:10px">${L("{m} isn't the best month here. Deima can suggest an alternative.", { m: monName(m) })}</div>`}
  <h4>${L('Things to do')}${r ? '' : ` <em>· ${L('add to the route to choose')}</em>`}</h4><div class="tb-acts">${p.acts.map(([a, t]) => { const on = r && r.acts.includes(a); return `<label class="${on ? 'on' : ''}"><input type="checkbox" data-a="act" data-p="${p.id}" data-v="${esc(a)}" ${on ? 'checked' : ''} ${r ? '' : 'disabled'}>${esc(L(a))}${S.ints.includes(t) ? `<span class="m">${L('Matches')}</span>` : ''}</label>`; }).join('')}</div>
  <h4>${L('Hotel')}</h4><select data-in="hotel" data-p="${p.id}" ${r ? '' : 'disabled'} aria-label="${esc(L('Hotel preference') + ': ' + pn(p))}">${[HOTEL_ANY, ...STAY.slice(0, 4).map((s) => s[0] + ' hotel')].map((o) => `<option value="${esc(o)}" ${r && r.hotel === o ? 'selected' : ''}>${esc(L(o))}</option>`).join('')}</select></div>`;
  }
  function routeList() {
    const n = planned(), left = S.nights - n;
    const head = `<div style="display:flex;justify-content:space-between"><b>${L('The route')}</b><small>${L('{a} of {b} nights planned', { a: n, b: S.nights })}</small></div>`;
    if (!S.route.length) return `<div class="tb-panel">${head}<p class="sub" style="margin:8px 0 0">${L('No stops yet. Tap a place on the map and press "Add to route".')}</p></div>`;
    let prev = AIR, h = '';
    S.route.forEach((r, i) => {
      const p = PB[r.id], k = km(prev, p);
      h += `<div class="tb-leg ${k > 200 ? 'long' : ''}">${i ? L('Drive') : L('From the airport')} · ${k} km · ${hrs(k)}${k > 200 ? ' · ' + L('long drive, consider a stop between') : ''}</div><div class="tb-stop"><span class="num">${i + 1}</span><div><b>${esc(pn(p))}</b><small>${L('{n} activities', { n: r.acts.length })} · ${esc(r.hotel === HOTEL_ANY ? L('Deima picks the hotel') : L(r.hotel))}</small></div><div class="ctl"><button class="tb-mini" data-a="nights" data-v="${r.id}" data-d="-1" aria-label="${esc(L('One night less') + ': ' + pn(p))}">−</button><b>${r.n}${L('n')}</b><button class="tb-mini" data-a="nights" data-v="${r.id}" data-d="1" aria-label="${esc(L('One night more') + ': ' + pn(p))}">+</button><button class="tb-mini" data-a="move" data-v="${r.id}" data-d="-1" aria-label="${esc(L('Move earlier') + ': ' + pn(p))}" ${i ? '' : 'disabled'}>↑</button><button class="tb-mini" data-a="move" data-v="${r.id}" data-d="1" aria-label="${esc(L('Move later') + ': ' + pn(p))}" ${i < S.route.length - 1 ? '' : 'disabled'}>↓</button></div></div>`;
      prev = p;
    });
    const k = km(prev, AIR); h += `<div class="tb-leg ${k > 200 ? 'long' : ''}">${L('Back to the airport')} · ${k} km · ${hrs(k)}</div>`;
    return `<div class="tb-panel">${head}${h}${S.route.length > 2 ? `<button class="tb-pill" data-a="order">⇅ ${L('Suggest the best order')}</button>` : ''}${left > 0 ? `<div class="tb-tip">${L('{n} night(s) left. Add another place, or leave them for Deima to suggest.', { n: left })}</div>` : left < 0 ? `<div class="tb-tip tb-warn">${L("That's {n} night(s) more than the stay. Reduce a stop or add nights in step 1.", { n: -left })}</div>` : ''}</div>`;
  }
  function s3() {
    const best = matches();
    return `${stepEy(3)}<h2>${L('Build the route on the map')}</h2><p class="sub">${L('Tap a place to see what guests can do there, then add it to the route. Brighter rings mean a better match.')}</p>
  <div class="tb-route"><div class="tb-map">${mapSvg()}<div class="tb-legend"><span><i style="background:#E8C46A"></i>${L('Good match')}</span><span><i style="background:#0B2B6B"></i>${L('In the route')}</span><span><i style="background:#fff;border:1.5px solid #1E5BD8"></i>${L('Tap to explore')}</span></div></div>
  <div>${S.sel ? detail() : `<div class="tb-panel"><b>${L('Start here')}</b><p class="sub" style="margin:4px 0 10px">${L('Tap a pin on the map, or pick one of the best matches:')}</p><div class="tb-chips">${(best.length ? best : P.slice(0, 6)).map((p) => `<button class="tb-chip" data-a="pick" data-v="${p.id}">${esc(pn(p))} ${'•'.repeat(Math.max(1, score(p)))}</button>`).join('')}</div></div>`}${routeList()}</div></div>`;
  }
  /* step 4 */
  function s4() {
    return `${stepEy(4)}<h2>${L('Stay and extras')}</h2><p class="sub">${L("We've suggested rooms and a vehicle for the group. Change anything you like.")}</p>
  <h4>${L('Meals')}</h4><div class="tb-cards">${MEALS.map((m) => choice('meals', m[0], S.meals === m[0], L(m[1]), L(m[2]))).join('')}</div>
  <h4>${L('Rooms')} <em>${L('suggested for {a} adult(s) and {k} child(ren)', { a: S.adults, k: S.kids })}</em></h4><div class="tb-grid3">${stepper(L('Single rooms'), '', 'rooms.s', 0, 150)}${stepper(L('Double / twin'), '', 'rooms.d', 0, 150)}${stepper(L('Triple rooms'), '', 'rooms.t', 0, 100)}</div>
  <div class="tb-grid2" style="margin-top:16px"><div><span class="f" style="font-size:13px;font-weight:700">${L('Transport')} <small style="font-weight:500;color:#5b6680">${L('for {n} travellers', { n: S.adults + S.kids })}</small></span><div class="tb-tip" style="margin-top:5px">${L(transportEn())} · ${L('whole trip')}</div></div>
  <label class="f">${L('Guide language')}<select data-in="lang">${LANGS.map((l) => `<option value="${l}" ${S.lang === l ? 'selected' : ''}>${esc(L(l))}</option>`).join('')}</select></label>
  <label class="tb-check"><input type="checkbox" data-in="flights" ${S.flights ? 'checked' : ''}><span><b>${L('Add flights')}</b><small>${L("Deima's IATA ticketing team adds flight options.")}</small></span></label>
  <label class="tb-check"><input type="checkbox" data-in="visa" ${S.visa ? 'checked' : ''}><span><b>${L('Visa / ETA help')}</b><small>${L('Deima confirms what the guests need and can apply for them.')}</small></span></label>
  ${S.flights ? `<label class="f">${L('Flying from')} <small>${L('city or airport')}</small><input type="text" data-in="flyFrom" value="${esc(S.flyFrom)}" placeholder="${esc(L('e.g. Seoul Incheon, Tokyo Narita'))}"></label><span></span>` : ''}
  <div><span class="f" style="font-size:13px;font-weight:700">${L('Target budget per person')} <small style="font-weight:500;color:#5b6680">${L('optional, excluding flights')}</small></span><div style="display:grid;grid-template-columns:96px minmax(0,1fr);gap:8px"><select data-in="cur" aria-label="${esc(L('Currency'))}">${['USD', 'EUR', 'KRW', 'JPY', 'DKK', 'ILS', 'GBP', 'LKR'].map((c) => `<option ${S.cur === c ? 'selected' : ''}>${c}</option>`).join('')}</select><input type="number" min="0" step="50" data-in="budget" value="${esc(S.budget)}" placeholder="1500" aria-label="${esc(L('Target budget per person'))}"></div></div>
  <label class="f">${L('Special requests')} <small>${L('optional')}</small><textarea data-in="notes" placeholder="${esc(L('Anniversaries, dietary needs, accessibility, preferred hotels…'))}">${esc(S.notes)}</textarea></label></div>`;
  }
  /* step 5 */
  function s5() {
    const n = natc();
    const opts = (sel) => COUNTRIES.map((c) => `<option value="${esc(c[0])}" ${sel === c[0] ? 'selected' : ''}>${esc(L(c[0]))}</option>`).join('');
    return `${stepEy(5)}<h2>${L('Where should we send the quotation?')}</h2><p class="sub">${L('The partner desk in Colombo checks the plan and sends your agency prices.')}</p>
  <div class="tb-grid2"><label class="f">${L('Agency name')}<input type="text" data-in="agency" value="${esc(S.agency)}" autocomplete="organization"></label><label class="f">${L('Contact person')}<input type="text" data-in="name" value="${esc(S.name)}" autocomplete="name"></label>
  <label class="f">${L('Email')}<input type="email" data-in="email" value="${esc(S.email)}" autocomplete="email" dir="ltr"></label>
  <label class="f">${L('Contact number')}<div style="display:grid;grid-template-columns:96px minmax(0,1fr);gap:8px" dir="ltr"><select data-in="cc" aria-label="${esc(L('Country code'))}">${[...new Set(COUNTRIES.map((c) => c[2]).filter(Boolean))].map((x) => `<option ${S.cc === x ? 'selected' : ''}>${x}</option>`).join('')}</select><input type="tel" data-in="phone" value="${esc(S.phone)}" autocomplete="tel-national"></div></label>
  <label class="f">${L('Agency country')}<select data-in="from"><option value="">${L('Choose a country')}</option>${opts(S.from)}</select></label>
  <label class="f">${L("Guests' nationality")} <small>${L('optional')}</small><select data-in="nat"><option value="">${L('Choose a country')}</option>${opts(S.nat)}</select></label>
  <label class="f">${L('Your reference')} <small>${L('optional')}</small><input type="text" data-in="cref" value="${esc(S.cref)}"></label></div>
  <label class="tb-check" style="margin-top:14px"><input type="checkbox" data-in="waSame" ${S.waSame ? 'checked' : ''}><span>${L('Our WhatsApp number is the same as the contact number')}</span></label>
  ${S.waSame ? '' : `<label class="f" style="margin-top:10px;max-width:420px">${L('WhatsApp number')}<input type="tel" data-in="wa" value="${esc(S.wa)}" dir="ltr"></label>`}
  <h4>${L('Best way to reach you')}</h4><div class="tb-chips">${['Email', 'WhatsApp', 'Phone call'].map((r) => `<button class="tb-chip" data-a="set" data-k="reach" data-v="${r}" aria-pressed="${S.reach === r}">${L(r)}</button>`).join('')}</div>
  ${n && n[1] !== 'LKA' && n[1] !== '—' ? `<div class="tb-tip">ℹ ${L('Guests from {c} need a Sri Lanka ETA before arrival. Deima confirms the current rules and can apply for them.', { c: L(n[0]) })}</div>` : ''}
  <label class="tb-check" style="margin-top:14px"><input type="checkbox" data-in="consent" ${S.consent ? 'checked' : ''}><span>${L('Deima Travels may contact us about this request by email, phone or WhatsApp.')}</span></label>`;
  }
  /* itinerary (English for the quotation; translated on screen) */
  function days() {
    const out = []; let d = 0, prev = AIR;
    S.route.forEach((r, i) => {
      const p = PB[r.id], k = km(prev, p), acts = r.acts.slice();
      const t = i === 0 ? ['Arrive in Sri Lanka, transfer to {p}', { p: p.name }] : ['Travel to {p}', { p: p.name }];
      const first = r.n > 1 ? [] : acts.splice(0);
      out.push({ d: d++, t, k, from: i ? PB[S.route[i - 1].id] : null, acts: first, place: p });
      for (let n = 1; n < r.n; n++) { const chunk = n === 1 ? acts.splice(0) : []; out.push({ d: d++, t: [n === 1 ? 'Explore {p}' : 'At leisure in {p}', { p: p.name }], acts: chunk, place: p }); }
      prev = p;
    });
    const left = S.nights - planned();
    for (let n = 0; n < left; n++) out.push({ d: d++, t: ['Extra day: Deima will suggest', {}], acts: [] });
    if (S.route.length) { const k = km(prev, AIR); out.push({ d: d++, t: ['Transfer to the airport and depart', {}], k, acts: [] }); }
    return out;
  }
  const dayTitle = (x, en) => { const v = Object.assign({}, x.t[1]); if (!en && x.place) v.p = pn(x.place); return en ? x.t[0].replace('{p}', v.p || '') : L(x.t[0], v); };
  const dayNote = (x, en) => (x.k == null ? '' : x.t[0].startsWith('Transfer to the airport') ? (en ? `≈${x.k} km by road` : `≈${x.k} km · ${hrs(x.k)}`) : (en ? `≈${x.k} km by road from ${x.from ? x.from.name : 'the airport'}` : `≈${x.k} km · ${hrs(x.k)} · ${L('from {p}', { p: x.from ? pn(x.from) : L('the airport') })}`));
  function quoteText() {
    const c = ctry(), n = natc(), ro = rooms();
    const ref = S.ref || 'DTP-' + (S.date || new Date().toISOString().slice(0, 10)).replace(/-/g, '').slice(2) + '-' + String(S.phone || '0000').replace(/\D/g, '').slice(-4).padStart(4, '0');
    const Ls = [`DEIMA TRAVELS — PARTNER TRIP REQUEST  ${ref}`, '', `Agency: ${S.agency || '—'}${c ? ' (' + c[0] + ')' : ''}`, `Contact: ${S.name || '—'}`, `Email: ${S.email || '—'}`, `Phone: ${S.cc} ${S.phone || '—'}${S.waSame ? ' (WhatsApp)' : ''}`, ...(S.waSame ? [] : [`WhatsApp: ${S.wa || '—'}`]), `Agency reference: ${S.cref || '—'}`, `Contact by: ${S.reach}  ·  Consent: ${S.consent ? 'yes' : 'no'}`, `Site language: ${lg()}`, '',
      `Destination: Sri Lanka  ·  Trip: ${S.type}`, `Arrival: ${fmtDate(S.date, 0, 1)}  ·  Nights: ${S.nights}  ·  Departure: ${S.date ? fmtDate(S.date, S.nights, 1) : '–'}`, `Guests: ${S.adults} adult(s), ${S.kids} child(ren)${n ? '  ·  Nationality: ' + n[0] : ''}`, `Hotels: ${S.stay}  ·  Pace: ${S.pace}  ·  Meals: ${MEALS.find((m) => m[0] === S.meals)[1]}`, `Rooms: ${ro.s} single, ${ro.d} double/twin, ${ro.t} triple`, `Transport: ${transportEn()}  ·  Guide language: ${S.lang}`, `Flights: ${S.flights ? 'yes, from ' + (S.flyFrom || '—') : 'no'}  ·  Visa/ETA help: ${S.visa ? 'yes' : 'no'}`, `Target budget per person (excl. flights): ${S.budget ? S.cur + ' ' + S.budget : 'not given'}`, `Interests: ${S.ints.map((i) => INT[i]).join(', ') || '—'}`, '', 'ROUTE'];
    S.route.forEach((r, i) => Ls.push(`${i + 1}. ${PB[r.id].name} — ${r.n} night(s) — ${r.hotel}`, `   ${r.acts.join(', ') || 'no activities chosen'}`));
    Ls.push('', 'DAY BY DAY'); days().forEach((x) => Ls.push(`Day ${x.d + 1} (${fmtDate(S.date, x.d, 1)}): ${dayTitle(x, 1)}${x.acts.length ? ' — ' + x.acts.join(', ') : ''}`));
    Ls.push('', `Special requests: ${S.notes || '—'}`); return Ls.join('\n');
  }
  /* step 6 */
  function s6() {
    const ro = rooms(), nr = ro.d + ro.s + ro.t;
    const live = window.DeimaQuote && window.DeimaQuote.live;
    return `${stepEy(6)}<h2>${L('Review the request')}</h2><p class="sub">${L('This is a draft. The partner desk checks it, adds prices and sends a full quotation.')}</p>
  <div class="tb-sum"><div><small>${L('Guests')}</small><b>${S.adults}${S.kids ? ' + ' + S.kids : ''}</b></div><div><small>${L('Arrival')}</small><b>${fmtDate(S.date)}</b></div><div><small>${L('Length')}</small><b>${L('{n} nights', { n: S.nights })}</b></div><div><small>${L('Trip')}</small><b>${esc(L(S.type))}</b></div><div><small>${L('Hotels')}</small><b>${esc(L(S.stay))} · ${L('{n} room(s)', { n: nr })}</b></div><div><small>${L('Meals')}</small><b>${L(MEALS.find((m) => m[0] === S.meals)[1])}</b></div><div><small>${L('Guide')}</small><b>${esc(L(S.lang))}</b></div><div><small>${L('Extras')}</small><b>${[S.flights && L('Flights'), S.visa && L('Visa help')].filter(Boolean).join(' · ') || L('None')}</b></div></div>
  <h4>${L('Day by day')}</h4>${S.route.length ? `<div class="tb-days">${days().map((x) => `<div class="tb-day"><div class="d"><b>${L('Day {n}', { n: x.d + 1 })}</b><small>${fmtDate(S.date, x.d)}</small></div><div><h5>${esc(dayTitle(x))}</h5>${x.k != null ? `<p>${esc(dayNote(x))}</p>` : ''}${x.acts.length ? `<ul>${x.acts.map((a) => `<li>${esc(L(a))}</li>`).join('')}</ul>` : ''}</div></div>`).join('')}</div>` : `<div class="tb-tip tb-warn">${L('No route yet. Go back to step 3 to add places, or send it and Deima will plan the route.')}</div>`}
  <div class="tb-grid2" style="margin-top:14px"><div class="tb-tip">${L("We'll reply by {r}.", { r: L(S.reach) })}</div>${live ? '' : `<div class="tb-tip tb-warn"><b>${L('Demo mode.')}</b> ${L('Nothing is sent yet.')}</div>`}</div>
  ${S.stat ? `<p class="qStat" data-state="${S.stat.state}" role="status">${esc(S.stat.text)}</p>` : ''}
  <details ${S.sent ? 'open' : ''}><summary>${L('What Deima receives')}</summary><pre id="tbQuote" dir="ltr">${esc(quoteText())}</pre><button class="tb-pill" data-a="copy">${L('Copy request')}</button> <span id="tbCopied" style="font-size:13px"></span></details>`;
  }
  /* send as the standard Deima quote request (quote.js) */
  async function sendTrip() {
    const c = ctry(), n = natc(), iso = (add) => { if (!S.date) return ''; const d = new Date(S.date + 'T12:00:00'); d.setDate(d.getDate() + add); return d.toISOString().slice(0, 10); };
    const phone = S.phone.trim() ? `${S.cc} ${S.phone.trim()}` : '';
    const svc = ['Tour package', 'Hotels', 'Transport', ...(S.flights ? ['Flights'] : []), ...(S.visa ? ['Visa'] : [])];
    S.busy = true; S.ref = ''; render(true);
    const el = document.createElement('p');
    const note = [`Partner agency: ${S.agency}${c ? ' (' + c[0] + ')' : ''}`, S.cref ? `Agency reference: ${S.cref}` : '', n ? `Guests' nationality: ${n[0]}` : '', `Guide language: ${S.lang}`, S.notes].filter(Boolean).join(' · ');
    const input = {
      customer: { name: `${S.name} · ${S.agency}`, email: S.email, phone, whatsapp: S.waSame ? phone : S.wa, countryOfResidence: c ? c[0] : '', preferredContact: S.reach, consent: S.consent },
      trip: { services: svc, origin: S.flights ? S.flyFrom : (c ? c[0] : ''), destination: 'Sri Lanka', travelDate: S.date, nights: S.nights, adults: S.adults, children: S.kids, travellersNote: `${S.type} (B2B partner request)`, style: `${S.stay}, ${S.pace} pace`, budget: { amount: S.budget, currency: S.budget ? S.cur : '' }, notes: note },
      itinerary: days().map((x) => ({ day: x.d + 1, date: iso(x.d), title: dayTitle(x, 1), activities: x.acts }))
    };
    input.reference = window.DeimaQuote.build('partner-builder', input).reference; S.ref = input.reference;
    input.summaryText = quoteText();
    const { result } = await window.DeimaQuote.submit('partner-builder', input, el, L);
    S.busy = false; S.sent = !result.invalid; S.stat = { state: el.dataset.state, text: el.textContent }; render(true);
  }
  const VIEWS = [s1, s2, s3, s4, s5, s6];
  function valid() {
    if (S.step === 0 && !S.date) return L('Choose the arrival date to continue.');
    if (S.step === 4) {
      if (!S.agency.trim()) return L('Add your agency name to continue.');
      if (!S.name.trim()) return L('Add a contact person to continue.');
      if (!/^\S+@\S+\.\S+$/.test(S.email)) return L('Add a valid email to continue.');
      if (!S.phone.trim()) return L('Add a contact number to continue.');
      if (!S.from) return L('Choose your agency country.');
    }
    return '';
  }
  function render(keepScroll) {
    const main = $('#tbMain'), top = main.scrollTop;
    stepsBar(); main.innerHTML = VIEWS[S.step](); card();
    const v = valid(), nx = $('#tbNext');
    $('#tbHint').textContent = v;
    nx.innerHTML = S.step === 5 ? (S.busy ? L('Sending…') : S.sent ? (S.stat && S.stat.state === 'ok' ? L('Sent ✓') : L('Request ready ✓')) : L('Send to Deima →')) : `${L('Next')}<span class="nx-l">: ${L(STEPS[S.step + 1])}</span> ${document.documentElement.dir === 'rtl' ? '←' : '→'}`;
    nx.className = 'tb-btn' + (S.step === 5 ? ' go' : ''); nx.disabled = !!v;
    root.querySelector('[data-a=back]').style.visibility = S.step ? 'visible' : 'hidden';
    main.scrollTop = keepScroll ? top : 0; save();
  }
  function light() { card(); const v = valid(); $('#tbHint').textContent = v; $('#tbNext').disabled = !!v; save(); }

  /* events */
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
    const a = b.dataset.a, v = b.dataset.v, k = b.dataset.k;
    if (a === 'close') return close();
    if (a === 'back') { S.step = Math.max(0, S.step - 1); S.sent = false; S.stat = null; return render(); }
    if (a === 'next') { if (valid()) return; if (S.step === 5) { if (S.busy || S.sent) return; return sendTrip(); } S.step++; S.max = Math.max(S.max, S.step); if (S.step === 2 && !S.route.length && !S.sel) { const m = matches()[0]; if (m) S.sel = m.id; } return render(); }
    if (a === 'goto') { S.step = +b.dataset.i; return render(); }
    if (a === 'set') { S[k] = v; return render(true); }
    if (a === 'tog') { S[k] = S[k].includes(v) ? S[k].filter((x) => x !== v) : [...S[k], v]; return render(true); }
    if (a === 'inc') { const d = +b.dataset.d, mn = +b.dataset.min, mx = +b.dataset.max; if (k.startsWith('rooms.')) { const r = { ...rooms() }, f = k.split('.')[1]; r[f] = Math.min(mx, Math.max(mn, r[f] + d)); S.rooms = r; } else { S[k] = Math.min(mx, Math.max(mn, S[k] + d)); if (k === 'adults' || k === 'kids') S.rooms = null; } return render(true); }
    if (a === 'pick') { S.sel = v; return render(true); }
    if (a === 'add') { const p = PB[v]; if (!inRoute(v)) S.route.push({ id: v, n: Math.max(1, Math.min(perStop(), S.nights - planned() || 1)), acts: p.acts.filter((x) => S.ints.includes(x[1])).map((x) => x[0]), hotel: HOTEL_ANY }); return render(true); }
    if (a === 'remove') { S.route = S.route.filter((r) => r.id !== v); return render(true); }
    if (a === 'nights') { const r = S.route.find((x) => x.id === v); r.n = Math.max(1, Math.min(14, r.n + +b.dataset.d)); return render(true); }
    if (a === 'move') { const i = S.route.findIndex((x) => x.id === v), j = i + +b.dataset.d; if (j < 0 || j >= S.route.length) return; [S.route[i], S.route[j]] = [S.route[j], S.route[i]]; return render(true); }
    if (a === 'order') { const left = S.route.slice(), out = []; let cur = AIR; while (left.length) { left.sort((x, y) => km(cur, PB[x.id]) - km(cur, PB[y.id])); const n = left.shift(); out.push(n); cur = PB[n.id]; } S.route = out; return render(true); }
    if (a === 'reset') { S = fresh(); return render(); }
    if (a === 'copy') { const t = $('#tbQuote').textContent; navigator.clipboard.writeText(t).then(() => { $('#tbCopied').textContent = L('Copied. Paste it into an email or WhatsApp.'); }).catch(() => { $('#tbCopied').textContent = L('Select the text above to copy it.'); }); }
  });
  root.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.a === 'act') { const r = S.route.find((x) => x.id === t.dataset.p); if (r) r.acts = t.checked ? [...r.acts, t.dataset.v] : r.acts.filter((x) => x !== t.dataset.v); return render(true); }
    const k = t.dataset.in; if (!k) return;
    if (k === 'hotel') { const r = S.route.find((x) => x.id === t.dataset.p); if (r) r.hotel = t.value; return render(true); }
    S[k] = t.type === 'checkbox' ? t.checked : t.value;
    if (k === 'from') { const c = ctry(); if (c && c[2]) S.cc = c[2]; }
    if (['date', 'flights', 'waSame', 'from', 'nat', 'lang', 'cur', 'consent'].includes(k)) return render(true);
    light();
  });
  root.addEventListener('input', (e) => { const t = e.target, k = t.dataset.in; if (!k || t.type === 'checkbox' || t.tagName === 'SELECT') return; S[k] = t.value; light(); });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key === 'Tab') { const f = [...root.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea,[tabindex="0"],summary')].filter((x) => x.offsetParent); if (f.length) { const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
    const g = e.target.closest('g[data-a=pick]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); S.sel = g.dataset.v; render(true); }
  });
  /* open(opts): opts.stops = site place names (from a tour), opts.nights, opts.type */
  function open(opts = {}) {
    lastFocus = document.activeElement;
    if (opts.stops && opts.stops.length) {
      const ids = [...new Set(opts.stops.map((s) => SITE[s]).filter(Boolean))];
      if (ids.length) {
        if (opts.nights) S.nights = opts.nights;
        const each = Math.max(1, Math.floor(S.nights / ids.length));
        S.route = ids.map((id) => ({ id, n: each, acts: PB[id].acts.slice(0, 2).map((x) => x[0]), hotel: HOTEL_ANY }));
        S.sel = ids[0]; S.step = 0; S.max = Math.max(S.max, 2);
      }
    }
    if (opts.type) S.type = opts.type;
    shell(); scrim.hidden = false; root.hidden = false; document.documentElement.style.overflow = 'hidden'; render();
    setTimeout(() => root.querySelector('.tb-x').focus(), 50);
  }
  function close() { root.hidden = true; scrim.hidden = true; document.documentElement.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  window.DeimaTrip = { open, close, places: P };
})();
