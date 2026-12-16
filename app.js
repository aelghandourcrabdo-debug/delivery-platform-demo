/* White-label delivery platform demo — sample data, no backend, nothing persists. */
const S = {
  strip:['نسخة تجريبية للعرض — بيانات وهمية بالكامل، بدون سيرفر، ولا يتم حفظ أي شيء. الصفحة ترجع لحالتها الأولى عند التحديث.','Demo build — sample data only. No backend, nothing is saved. The page resets on refresh.'],
  platform:['منصة التوصيل','Delivery platform'],
  tenantLbl:['شركة التوصيل','Delivery company'],
  tabDispatch:['لوحة التوزيع','Dispatch'],
  tabDriver:['تطبيق السائق','Driver app'],
  tabRoute:['ترتيب المسار','Route order'],
  tabSettle:['التسويات','Settlements'],

  today:['اليوم','Today'],
  ordersToday:['طلبات اليوم','Orders today'],
  openOrders:['طلبات مفتوحة','Open orders'],
  cashOnStreet:['كاش مع السائقين','Cash with drivers'],
  driversOnline:['سائقون متاحون','Drivers available'],

  dispatchTitle:['طلبات مباشرة','Live orders'],
  dispatchSub:['اختر طلبًا ثم أرسله لكل السائقين المتاحين بضغطة واحدة','Pick an order, then send it to every available driver in one tap'],
  thOrder:['الطلب','Order'],
  thShop:['المتجر','Shop'],
  thArea:['منطقة العميل','Customer area'],
  thAmount:['مبلغ التحصيل','To collect'],
  thStatus:['الحالة','Status'],
  thDriver:['السائق','Driver'],
  thAge:['منذ','Age'],
  broadcast:['أرسل الطلب لكل السائقين','Broadcast to all drivers'],
  broadcastSub:['ضغطة واحدة تعرض الطلب على كل سائق متاح الآن','One tap offers the job to every free driver'],
  broadcastNone:['اختر طلبًا من القائمة أولًا','Select an order from the list first'],
  broadcastDone:['تم عرض الطلب على {n} سائقًا متاحًا','Job offered to {n} available drivers'],
  fleet:['الأسطول','Fleet'],
  fleetSub:['من متاح، ومن مشغول، وكم طلبًا يحمل','Who is free, who is busy, how much they carry'],
  free:['متاح','Free'],
  busy:['مشغول','Busy'],
  off:['غير متصل','Offline'],
  carrying:['يحمل {n} طلب','Carrying {n}'],
  noSelection:['لم يتم اختيار طلب','No order selected'],
  selected:['الطلب المحدد','Selected order'],

  st_new:['جديد','New'],
  st_offered:['معروض على السائقين','Offered'],
  st_assigned:['مع سائق','Assigned'],
  st_picked:['تم الاستلام','Picked up'],
  st_done:['تم التسليم','Delivered'],
  st_late:['متأخر','Late'],

  driverTitle:['تطبيق السائق','Driver app'],
  driverSub:['شاشة الهاتف كما يراها السائق: يستقبل الطلب، يقبل، ثم يرى مساره','The phone screen as the driver sees it: incoming job, accept, then the run'],
  asDriver:['السائق الحالي','Current driver'],
  incoming:['طلب جديد وارد','Incoming job'],
  accept:['قبول الطلب','Accept job'],
  decline:['رفض','Decline'],
  noIncoming:['لا يوجد طلب وارد الآن','No incoming job right now'],
  noIncomingSub:['أرسل طلبًا من لوحة التوزيع ليظهر هنا فورًا','Broadcast an order from the dispatch board and it lands here'],
  accepted:['تم قبول الطلب','Job accepted'],
  acceptedSub:['الطلب الآن معك وأضيف لمسار اليوم','It is yours now and added to today’s run'],
  runToday:['مسار اليوم','Today’s run'],
  runEmpty:['لا طلبات في مسارك بعد','No stops on your run yet'],
  collect:['التحصيل من العميل','Collect from customer'],
  shopPay:['حساب المتجر','Shop payout'],
  delivered:['تم التسليم','Delivered'],
  deliverBtn:['تم التسليم والتحصيل','Delivered & collected'],
  phoneLbl:['الهاتف','Phone'],
  shift:['الوردية','Shift'],
  cashBox:['الكاش معك','Cash on you'],

  routeTitle:['ترتيب المسار','Route order'],
  routeSub:['نفس الطلبات بترتيب أفضل — المسافات بيانات تجريبية وليست خدمة خرائط','The same stops in a better order. Distances are sample data, not a maps service'],
  stops:['المحطات','Stops'],
  current:['الترتيب الحالي','Current order'],
  optimised:['الترتيب المحسّن','Recalculated order'],
  recalc:['أعد ترتيب المسار','Recalculate route'],
  recalcAgain:['أعد الترتيب مرة أخرى','Recalculate again'],
  before:['قبل','Before'],
  after:['بعد','After'],
  saving:['أقصر بـ {km} كم','{km} km shorter'],
  savingPct:['تحسين {p}%','{p}% shorter'],
  mapNote:['خريطة تخطيطية تقريبية — النقاط مرقّمة بترتيب الزيارة','Schematic map — numbered in visiting order'],
  depot:['المستودع','Depot'],
  km:['كم','km'],
  min:['دقيقة','min'],
  legFrom:['من','from'],
  recalcDone:['تم ترتيب المسار من جديد','Route reordered'],
  routeEmpty:['لا محطات في هذا المسار','No stops on this run'],

  settleTitle:['التسويات','Settlements'],
  settleSub:['كاش كل سائق، ومستحقات كل متجر، والفرق بينهما','Cash per driver, what each shop is owed, and the difference'],
  byDriver:['حسب السائق','By driver'],
  byShop:['حسب المتجر','By shop'],
  thCollected:['المحصّل كاش','Collected cash'],
  thOrdersN:['عدد الطلبات','Orders'],
  thHandover:['المسلّم للشركة','Handed over'],
  thDiff:['الفرق','Difference'],
  thShopOrders:['قيمة الطلبات','Order value'],
  thCommission:['عمولة الشركة','Platform fee'],
  thOwed:['مستحق للمتجر','Owed to shop'],
  thShort:['غير محصّل','Uncollected'],
  thCash:['محصّل نقدًا','Cash collected'],
  platformCut:['لصالح المنصة','To the platform'],
  total:['الإجمالي','Total'],
  balanced:['مطابق','Settled'],
  short:['ناقص {v}','Short {v}'],
  over:['زيادة {v}','Over {v}'],
  settleNote:['الفرق = ما حصّله السائق نقدًا ناقص ما يجب تسليمه. أي فرق غير صفري يظهر بالأحمر للمراجعة.','Difference = cash the driver collected minus what should be handed over. Anything other than zero shows in red for review.'],
  cashTotal:['كاش محصّل','Cash collected'],
  owedTotal:['مستحق للمتاجر','Owed to shops'],
  feesTotal:['عمولة المنصة','Platform fees'],
  exportBtn:['نسخة للطباعة','Print view'],

  sar:['ر.س','SAR'],
  demoTag:['بيانات تجريبية','Sample data'],
  foot:['نسخة تجريبية لعرض المنصة. الأسماء والمبالغ والمسافات كلها وهمية، ولا يتم إرسال أي بيانات.','Demo build for a platform walkthrough. Names, amounts and distances are all fictional. No data leaves the page.'],
  order:['طلب','Order'],
  switchHint:['بدّل الشركة من الأعلى — كل الشاشات تتغيّر معها','Switch the company at the top — every screen re-skins with it'],
  dispatchedTo:['أُرسل إلى','Offered to'],
  driverAccepted:['قبل الطلب','accepted'],
  pickup:['الاستلام من','Pickup'],
  dropoff:['التسليم في','Drop-off'],
  items:['{n} أصناف','{n} items'],
  eta:['الوقت المتوقع','ETA'],
  ago:['منذ {n} د','{n} min ago'],
  fleetSize:['{n} سائق','{n} drivers'],
  loadLbl:['الحمل','Load'],
  todayRev:['تحصيل اليوم','Collected today'],
};

let lang = 'ar';
const t = (k, vars) => {
  const v = S[k]; let s = v ? v[lang === 'ar' ? 0 : 1] : k;
  if (vars) for (const key in vars) s = s.replace('{' + key + '}', vars[key]);
  return s;
};
const L = a => Array.isArray(a) ? (lang === 'ar' ? a[0] : a[1]) : a;
const fmt = (n, d = 2) => Number(n).toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d});
const money = n => lang === 'ar' ? fmt(n) + ' ر.س' : 'SAR ' + fmt(n);

/* ---------- tenants: the whole pitch ---------- */
const TENANTS = [
  {
    id:'saree3', name:['سريع','Saree3'], mark:['س','S'], tag:['توصيل داخل الرياض','Riyadh same-day delivery'],
    c:{brand:'#0f7b6c', brand2:'#0a5c51', accent:'#f5b301'}
  },
  {
    id:'wasl', name:['وصل','Wasl'], mark:['و','W'], tag:['توصيل المدن الشرقية','Eastern Province delivery'],
    c:{brand:'#1f5fbf', brand2:'#123a7a', accent:'#ffb020'}
  },
  {
    id:'barq', name:['برق','Barq'], mark:['ب','B'], tag:['توصيل سريع جدة','Jeddah express delivery'],
    c:{brand:'#8a2b6b', brand2:'#5a1745', accent:'#f2c14e'}
  },
];

/* ---------- sample data ---------- */
const SHOPS = [
  {id:'sh1', name:['مطعم الدوار','Al Dawar Restaurant'], area:['الروضة','Al Rawdah'], fee:0.12},
  {id:'sh2', name:['صيدلية النخبة','Al Nokhba Pharmacy'], area:['النزهة','Al Nuzhah'], fee:0.10},
  {id:'sh3', name:['بقالة الوفاء','Al Wafa Grocery'], area:['الشاطئ','Al Shati'], fee:0.08},
  {id:'sh4', name:['حلويات سعد الدين','Saadeddin Sweets'], area:['العليا','Al Olaya'], fee:0.12},
  {id:'sh5', name:['كافيه مروة','Marwa Cafe'], area:['الملز','Al Malaz'], fee:0.11},
  {id:'sh6', name:['أسماك الخليج','Gulf Fish Market'], area:['الخبر','Al Khobar'], fee:0.09},
];

const DRIVERS = [
  {id:'d1', name:['أحمد المصري','Ahmed Al Masri'], status:'free', load:0, done:4, area:['الروضة','Al Rawdah'], phone:'0551 204 118', collected:412.00, handover:412.00},
  {id:'d2', name:['محمد البلوشي','Mohammed Al Balushi'], status:'busy', load:2, done:3, area:['العليا','Al Olaya'], phone:'0553 771 902', collected:268.50, handover:268.50},
  {id:'d3', name:['راجيش كومار','Rajesh Kumar'], status:'free', load:0, done:6, area:['الملز','Al Malaz'], phone:'0556 330 447', collected:530.00, handover:500.00},
  {id:'d4', name:['عبدالله الحربي','Abdullah Al Harbi'], status:'busy', load:1, done:5, area:['النزهة','Al Nuzhah'], phone:'0559 884 610', collected:187.00, handover:187.00},
  {id:'d5', name:['سيد رحمن','Syed Rahman'], status:'free', load:0, done:5, area:['الشاطئ','Al Shati'], phone:'0547 512 096', collected:346.75, handover:346.75},
  {id:'d6', name:['يوسف الشمري','Yousef Al Shammari'], status:'off', load:0, done:0, area:['الخبر','Al Khobar'], phone:'0538 220 371', collected:0, handover:0},
];

const ORDERS = [
  {id:'ORD-4821', shop:'sh1', area:['الروضة','Al Rawdah'], amount:148.00, status:'new', driver:null, age:3, items:3},
  {id:'ORD-4822', shop:'sh4', area:['العليا','Al Olaya'], amount:96.50, status:'new', driver:null, age:6, items:2},
  {id:'ORD-4823', shop:'sh2', area:['النزهة','Al Nuzhah'], amount:212.75, status:'offered', driver:null, age:9, items:4},
  {id:'ORD-4824', shop:'sh3', area:['الشاطئ','Al Shati'], amount:74.00, status:'assigned', driver:'d2', age:14, items:5},
  {id:'ORD-4825', shop:'sh5', area:['الملز','Al Malaz'], amount:58.00, status:'picked', driver:'d4', age:19, items:2},
  {id:'ORD-4826', shop:'sh6', area:['الخبر','Al Khobar'], amount:326.00, status:'assigned', driver:'d2', age:22, items:6},
  {id:'ORD-4827', shop:'sh1', area:['الملز','Al Malaz'], amount:119.25, status:'new', driver:null, age:2, items:3},
  {id:'ORD-4828', shop:'sh4', area:['الروضة','Al Rawdah'], amount:63.00, status:'new', driver:null, age:11, items:1},
  {id:'ORD-4829', shop:'sh2', area:['العليا','Al Olaya'], amount:187.50, status:'late', driver:'d4', age:38, items:3},
];

/* stops for the route screen: schematic coordinates in a 0..640 x 0..360 canvas */
const STOPS = [
  {id:'s1', order:'ORD-4821', name:['مطعم الدوار','Al Dawar Restaurant'], area:['الروضة','Al Rawdah'], x:180, y:96, win:['14:00','14:00']},
  {id:'s2', order:'ORD-4824', name:['بقالة الوفاء','Al Wafa Grocery'], area:['الشاطئ','Al Shati'], x:468, y:150, win:['14:15','14:15']},
  {id:'s3', order:'ORD-4822', name:['حلويات سعد الدين','Saadeddin Sweets'], area:['العليا','Al Olaya'], x:300, y:250, win:['14:30','14:30']},
  {id:'s4', order:'ORD-4826', name:['أسماك الخليج','Gulf Fish Market'], area:['الخبر','Al Khobar'], x:560, y:300, win:['15:00','15:00']},
  {id:'s5', order:'ORD-4828', name:['حلويات سعد الدين','Saadeddin Sweets'], area:['الروضة','Al Rawdah'], x:120, y:280, win:['15:15','15:15']},
  {id:'s6', order:'ORD-4825', name:['كافيه مروة','Marwa Cafe'], area:['الملز','Al Malaz'], x:392, y:76, win:['15:30','15:30']},
];
const DEPOT = {x:250, y:170, name:['المستودع','Depot'], area:['الروضة','Al Rawdah']};

/* ---------- state ---------- */
const state = {
  tenant: 'saree3',
  tab: 'dispatch',
  selected: 'ORD-4821',
  incoming: null,
  offeredTo: [],
  route: STOPS.map(s => s.id),
  routeAfter: null,
  recalcCount: 0,
  run: [],
  deliveredCount: 4,
  driverCash: 412.00,
  toast: null,
};

const byId = (arr, id) => arr.find(x => x.id === id);
const shopOf = o => byId(SHOPS, o.shop);
const driverOf = id => DRIVERS.find(d => d.id === id);
const openOrders = () => ORDERS.filter(o => o.status !== 'done');

function applyTenant() {
  const tn = byId(TENANTS, state.tenant);
  const r = document.documentElement.style;
  r.setProperty('--brand', tn.c.brand);
  r.setProperty('--brand2', tn.c.brand2);
  r.setProperty('--accent', tn.c.accent);
  document.title = L(tn.name) + ' · ' + t('platform');
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(state._tt);
  state._tt = setTimeout(() => { el.hidden = true; }, 3200);
}

/* ---------- geometry: schematic distances, sample data ---------- */
const PX_KM = 0.025;                      // schematic scale
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) * PX_KM;
const minsFor = km => Math.max(3, Math.round(km * 2.4 + 4));

function routeTotal(order) {
  let km = 0, prev = DEPOT;
  for (const id of order) { const s = byId(STOPS, id); km += dist(prev, s); prev = s; }
  return km;
}
function legList(order) {
  const legs = []; let prev = DEPOT;
  for (const id of order) { const s = byId(STOPS, id); legs.push({id, km: dist(prev, s)}); prev = s; }
  return legs;
}
function nearestNeighbour(from, ids) {
  const left = ids.slice(), out = []; let cur = from;
  while (left.length) {
    let bi = 0, bd = Infinity;
    left.forEach((id, i) => { const d = dist(cur, byId(STOPS, id)); if (d < bd) { bd = d; bi = i; } });
    const pick = left.splice(bi, 1)[0];
    out.push(pick); cur = byId(STOPS, pick);
  }
  return out;
}
function twoOpt(order) {
  let best = order.slice(), bestKm = routeTotal(best), improved = true, guard = 0;
  while (improved && guard++ < 40) {
    improved = false;
    for (let i = 1; i < best.length - 1; i++) {
      for (let j = i + 1; j < best.length; j++) {
        const cand = best.slice(0, i).concat(best.slice(i, j + 1).reverse(), best.slice(j + 1));
        const km = routeTotal(cand);
        if (km < bestKm - 0.001) { best = cand; bestKm = km; improved = true; }
      }
    }
  }
  return best;
}

/* ---------- shell ---------- */
function render() {
  applyTenant();
  const tn = byId(TENANTS, state.tenant);
  const open = openOrders().length;
  document.getElementById('stripText').innerHTML =
    '<b>' + t('demoTag') + '</b> · ' + t('strip');

  const app = document.getElementById('app');
  app.innerHTML = `
  <header class="top">
    <div class="wrap toprow">
      <div class="logo">
        <div class="mark">${L(tn.mark)}</div>
        <div>
          <h1>${L(tn.name)}</h1>
          <small>${L(tn.tag)} · ${t('platform')}</small>
        </div>
      </div>
      <div class="spacer"></div>
      <div class="tenants" role="group" aria-label="${t('tenantLbl')}">
        ${TENANTS.map(x => `<button class="tenant" data-tenant="${x.id}" aria-pressed="${x.id === state.tenant}" style="--tc:${x.c.brand}">
          <span class="chip"></span><span class="tm">${L(x.mark)}</span><span>${L(x.name)}</span></button>`).join('')}
      </div>
      <div class="lang" role="group">
        <button data-lang="ar" aria-pressed="${lang === 'ar'}">عربي</button>
        <button data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
      </div>
    </div>
  </header>
  <nav class="tabs"><div class="wrap">
    ${tabBtn('dispatch', t('tabDispatch'), open)}
    ${tabBtn('driver', t('tabDriver'), state.incoming ? 1 : 0)}
    ${tabBtn('route', t('tabRoute'), 0)}
    ${tabBtn('settle', t('tabSettle'), 0)}
  </div></nav>
  <main><div class="wrap">${screen()}</div></main>
  <div class="foot">${t('foot')}</div>`;

  document.querySelectorAll('[data-tenant]').forEach(b => b.onclick = () => {
    state.tenant = b.dataset.tenant; render();
    toast(L(byId(TENANTS, state.tenant).name) + ' — ' + t('switchHint'));
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; render(); });
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { state.tab = b.dataset.tab; render(); });
  bindScreen();
}

function tabBtn(id, label, badge) {
  return `<button data-tab="${id}" aria-pressed="${state.tab === id}">${label}${badge ? `<span class="badge">${badge}</span>` : ''}</button>`;
}

function screen() {
  if (state.tab === 'driver') return driverScreen();
  if (state.tab === 'route') return routeScreen();
  if (state.tab === 'settle') return settleScreen();
  return dispatchScreen();
}

/* ---------- dispatch ---------- */
function dispatchScreen() {
  const open = openOrders();
  const cash = DRIVERS.reduce((a, d) => a + d.collected, 0);
  const freeN = DRIVERS.filter(d => d.status === 'free').length;
  const sel = state.selected ? byId(ORDERS, state.selected) : null;

  return `
  <div class="kpis">
    ${kpi(t('ordersToday'), fmt(ORDERS.length, 0), t('today'))}
    ${kpi(t('openOrders'), fmt(open.length, 0), t('fleetSize', {n: DRIVERS.length}))}
    ${kpi(t('cashOnStreet'), money(cash), t('todayRev'))}
    ${kpi(t('driversOnline'), fmt(freeN, 0), t('fleetSize', {n: DRIVERS.length}))}
  </div>
  <div class="grid two">
    <section class="card">
      <div class="hd"><h2>${t('dispatchTitle')}</h2><div class="sub">${t('dispatchSub')}</div></div>
      <div class="bd tight">
        <table>
          <thead><tr>
            <th>${t('thOrder')}</th><th>${t('thShop')}</th><th>${t('thArea')}</th>
            <th class="right">${t('thAmount')}</th><th>${t('thStatus')}</th><th>${t('thDriver')}</th><th>${t('thAge')}</th>
          </tr></thead>
          <tbody>
            ${ORDERS.map(o => {
              const d = o.driver ? driverOf(o.driver) : null;
              return `<tr data-order="${o.id}" class="${state.selected === o.id ? 'sel' : ''}" tabindex="0">
                <td class="orderid"><b>${o.id}</b><div class="area">${t('items', {n: o.items})}</div></td>
                <td class="shop">${L(shopOf(o).name)}</td>
                <td class="area">${L(o.area)}</td>
                <td class="right money">${money(o.amount)}</td>
                <td><span class="pill ${o.status}">${t('st_' + o.status)}</span></td>
                <td class="area">${d ? L(d.name) : '—'}</td>
                <td class="area">${t('ago', {n: fmt(o.age, 0)})}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <div class="grid" style="align-content:start">
      <section class="card">
        <div class="hd"><h2>${sel ? t('selected') : t('noSelection')}</h2>
          <div class="sub">${sel ? sel.id : t('broadcastNone')}</div></div>
        <div class="bd">
          ${sel ? `<div class="grid" style="gap:8px">
            <div class="kv"><span class="k">${t('thShop')}</span><span class="v">${L(shopOf(sel).name)}</span></div>
            <div class="kv"><span class="k">${t('thArea')}</span><span class="v">${L(sel.area)}</span></div>
            <div class="kv"><span class="k">${t('thAmount')}</span><span class="v money">${money(sel.amount)}</span></div>
            <div class="kv"><span class="k">${t('thStatus')}</span><span class="v"><span class="pill ${sel.status}">${t('st_' + sel.status)}</span></span></div>
          </div>` : `<div class="note">${t('broadcastNone')}</div>`}
          <button class="broadcast" id="broadcastBtn" style="margin-top:14px" ${sel && sel.status !== 'done' && sel.status !== 'picked' ? '' : 'disabled'}>
            <span class="bicon">📣</span>
            <span>
              <span class="bt">${t('broadcast')}</span>
              <span class="bs">${t('broadcastSub')}</span>
            </span>
          </button>
          ${sel && state.offeredTo.length && state.offeredTo.includes(sel.id)
            ? `<div class="note" style="margin-top:10px">${t('broadcastDone', {n: fmt(state.offeredTo.filter(x => x === sel.id).length, 0)})}</div>` : ''}
        </div>
      </section>

      <section class="card">
        <div class="hd"><h2>${t('fleet')}</h2><div class="sub">${t('fleetSub')}</div></div>
        <div class="bd tight" style="padding:6px 14px">
          ${DRIVERS.map(d => `
            <div class="driver">
              <span class="dot-s ${d.status === 'free' ? 'free' : d.status === 'busy' ? 'busy' : 'off'}"></span>
              <span class="av">${L(d.name).slice(0, 1)}</span>
              <span style="flex:1;min-width:0">
                <span class="nm">${L(d.name)}</span>
                <span class="mt" style="display:block">${L(d.area)} · ${d.status === 'free' ? t('free') : d.status === 'busy' ? t('busy') : t('off')}</span>
              </span>
              <span class="mt">${d.load ? t('carrying', {n: fmt(d.load, 0)}) : ''}</span>
            </div>`).join('')}
        </div>
      </section>
    </div>
  </div>`;
}

function kpi(label, val, note) {
  return `<div class="kpi"><div class="lbl">${label}</div><div class="val">${val}</div><div class="note">${note}</div></div>`;
}

function bindScreen() {
  document.querySelectorAll('[data-order]').forEach(tr => {
    const pick = () => { state.selected = tr.dataset.order; render(); };
    tr.onclick = pick;
    tr.onkeydown = e => { if (e.key === 'Enter') pick(); };
  });
  const b = document.getElementById('broadcastBtn');
  if (b) b.onclick = broadcast;
  const acc = document.getElementById('acceptBtn');
  if (acc) acc.onclick = acceptJob;
  const dec = document.getElementById('declineBtn');
  if (dec) dec.onclick = () => { state.incoming = null; toast(t('noIncoming')); render(); };
  const rec = document.getElementById('recalcBtn');
  if (rec) rec.onclick = recalcRoute;
  document.querySelectorAll('[data-deliver]').forEach(el => el.onclick = () => deliver(el.dataset.deliver));
}

function broadcast() {
  const sel = byId(ORDERS, state.selected);
  if (!sel) return;
  const free = DRIVERS.filter(d => d.status === 'free');
  if (sel.status === 'new') sel.status = 'offered';
  state.offeredTo = state.offeredTo.filter(x => x !== sel.id);
  free.forEach(() => state.offeredTo.push(sel.id));
  state.incoming = sel.id;
  toast(t('broadcastDone', {n: fmt(free.length, 0)}));
  state.tab = 'driver';
  render();
}

/* ---------- driver app ---------- */
const ME = 'd1';
function myRun() { return ORDERS.filter(o => o.driver === ME && o.status !== 'done'); }

function driverScreen() {
  const tn = byId(TENANTS, state.tenant);
  const me = driverOf(ME);
  const inc = state.incoming ? byId(ORDERS, state.incoming) : null;
  const run = myRun();

  return `
  <div class="grid two">
    <section class="card">
      <div class="hd"><h2>${t('driverTitle')}</h2><div class="sub">${t('driverSub')}</div></div>
      <div class="bd">
        <div class="phonewrap"><div class="phone"><div class="screen">
          <div class="pbar">
            <div class="pm">${L(tn.mark)}</div>
            <div style="flex:1">
              <div class="pn">${L(me.name)}</div>
              <div class="pd">${L(tn.name)} · ${t('shift')} 14:00–22:00</div>
            </div>
            <div class="pd">${fmt(me.load, 0)} 🧺</div>
          </div>
          <div class="pbody">
            ${inc ? `
              <div class="job">
                <div class="jh"><span style="font-size:15px">🔔</span><span class="t">${t('incoming')}</span>
                  <span class="spacer" style="flex:1"></span><span class="pd" style="color:var(--muted)">${inc.id}</span></div>
                <div class="jb">
                  <div class="kv"><span class="k">${t('pickup')}</span><span class="v">${L(shopOf(inc).name)}</span></div>
                  <div class="kv"><span class="k">${t('dropoff')}</span><span class="v">${L(inc.area)}</span></div>
                  <div class="kv"><span class="k">${t('items', {n: inc.items})}</span><span class="v">${t('eta')} 12 ${t('min')}</span></div>
                  <div class="cod"><span>${t('collect')}</span><span>${money(inc.amount)}</span></div>
                  <div class="pactions">
                    <button class="pdecline" id="declineBtn">${t('decline')}</button>
                    <button class="paccept" id="acceptBtn">${t('accept')}</button>
                  </div>
                </div>
              </div>` : `
              <div class="ph-empty"><div style="font-size:26px;margin-bottom:6px">📭</div>
                <b>${t('noIncoming')}</b><br>${t('noIncomingSub')}</div>`}

            <div style="display:flex;align-items:center;gap:8px;margin-top:4px">
              <b style="font-size:13px">${t('runToday')}</b>
              <span class="pd" style="color:var(--muted)">${fmt(run.length, 0)}</span>
            </div>
            ${run.length ? run.map((o, i) => `
              <div class="runitem">
                <div class="seq">${fmt(i + 1, 0)}</div>
                <div class="rt" style="flex:1">
                  <b>${L(shopOf(o).name)}</b>
                  <div style="color:var(--muted)">${L(o.area)} · ${money(o.amount)}</div>
                  <div style="margin-top:6px">
                    <button class="btn sm" data-deliver="${o.id}" style="width:100%;justify-content:center">${t('deliverBtn')}</button>
                  </div>
                </div>
              </div>`).join('') : `<div class="ph-empty" style="padding:14px">${t('runEmpty')}</div>`}

            <div style="margin-top:auto;background:#fff;border:1px solid var(--line);border-radius:11px;padding:10px 11px;display:flex;justify-content:space-between;font-size:12.5px">
              <span style="color:var(--muted)">${t('cashBox')}</span><b>${money(me.collected)}</b>
            </div>
          </div>
        </div></div></div>
      </div>
    </section>

    <div class="grid" style="align-content:start">
      <section class="card">
        <div class="hd"><h2>${t('asDriver')}</h2><div class="sub">${L(me.name)} · ${t('phoneLbl')} <span class="ltr">${me.phone}</span></div></div>
        <div class="bd">
          <div class="grid" style="gap:8px">
            <div class="kv"><span class="k">${t('thStatus')}</span><span class="v">${me.status === 'free' ? t('free') : t('busy')}</span></div>
            <div class="kv"><span class="k">${t('loadLbl')}</span><span class="v">${fmt(me.load, 0)}</span></div>
            <div class="kv"><span class="k">${t('todayRev')}</span><span class="v money">${money(me.collected)}</span></div>
            <div class="kv"><span class="k">${t('st_done')}</span><span class="v">${fmt(state.deliveredCount, 0)}</span></div>
          </div>
          <div class="note" style="margin-top:12px">${t('acceptedSub')}</div>
        </div>
      </section>
      <section class="card">
        <div class="hd"><h2>${t('dispatchTitle')}</h2><div class="sub">${t('dispatchSub')}</div></div>
        <div class="bd tight" style="padding:6px 14px">
          ${ORDERS.filter(o => o.status === 'offered' || o.status === 'new').slice(0, 4).map(o => `
            <div class="driver"><span class="dot-s busy"></span>
              <span style="flex:1;min-width:0"><span class="nm">${o.id} · ${L(shopOf(o).name)}</span>
              <span class="mt" style="display:block">${L(o.area)} · ${money(o.amount)}</span></span>
              <span class="pill ${o.status}">${t('st_' + o.status)}</span>
            </div>`).join('') || `<div class="note" style="padding:10px 2px">${t('broadcastNone')}</div>`}
        </div>
      </section>
    </div>
  </div>`;
}

function acceptJob() {
  const o = byId(ORDERS, state.incoming);
  if (!o) return;
  o.driver = ME; o.status = 'assigned';
  const me = driverOf(ME); me.load += 1; me.status = 'busy';
  state.incoming = null;
  toast(t('accepted') + ' · ' + o.id);
  state.tab = 'driver';
  render();
}

function deliver(id) {
  const o = byId(ORDERS, id);
  if (!o) return;
  o.status = 'done';
  const me = driverOf(ME);
  me.collected += o.amount; me.handover += o.amount;
  me.load = Math.max(0, me.load - 1); if (!me.load) me.status = 'free';
  state.deliveredCount += 1;
  toast(t('st_done') + ' · ' + o.id + ' · ' + money(o.amount));
  render();
}

/* ---------- route ---------- */
function routeScreen() {
  const order = state.routeAfter || state.route;
  const legs = legList(order);
  const total = legs.reduce((a, l) => a + l.km, 0);
  const baseKm = routeTotal(state.route);
  const afterKm = state.routeAfter ? routeTotal(state.routeAfter) : null;
  const diff = afterKm !== null ? baseKm - afterKm : 0;
  const pct = afterKm !== null && baseKm > 0 ? Math.round((diff / baseKm) * 100) : 0;

  return `
  <div class="grid two">
    <section class="card">
      <div class="hd"><h2>${t('routeTitle')}</h2><div class="sub">${t('routeSub')}</div></div>
      <div class="bd">
        <div class="mapbox">${mapSvg(order)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;flex-wrap:wrap;gap:8px">
          <div class="legend">
            <span><i style="background:var(--brand)"></i>${t('stops')}</span>
            <span><i style="background:var(--accent)"></i>${t('depot')}</span>
            <span>${t('mapNote')}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="grid" style="align-content:start">
      <section class="card">
        <div class="hd">
          <h2>${state.routeAfter ? t('optimised') : t('current')}</h2>
          <div class="sub">${fmt(total, 1)} ${t('km')} · ${fmt(minsFor(total), 0)} ${t('min')}</div>
        </div>
        <div class="bd" style="padding:6px 16px 14px">
          ${legs.map((l, i) => {
            const s = byId(STOPS, l.id);
            return `<div class="stoprow">
              <span class="num">${fmt(i + 1, 0)}</span>
              <span class="info"><span class="a">${L(s.name)}</span>
                <span class="b" style="display:block">${L(s.area)} · ${s.order} · ${t('thAmount')} ${money(byId(ORDERS, s.order) ? byId(ORDERS, s.order).amount : 0)}</span></span>
              <span class="leg">${fmt(l.km, 1)} ${t('km')} · ${fmt(minsFor(l.km), 0)} ${t('min')}</span>
            </div>`;
          }).join('')}
          <div class="stoprow" style="border-bottom:0;padding-top:12px">
            <span class="num" style="background:var(--brand2)">Σ</span>
            <span class="info"><span class="a">${t('total')}</span></span>
            <span class="leg"><b>${fmt(total, 1)} ${t('km')}</b> · ${fmt(minsFor(total), 0)} ${t('min')}</span>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="bd">
          ${afterKm !== null ? `
            <div class="improve">
              <span style="font-size:18px">✅</span>
              <span>
                <span class="big">${t('saving', {km: fmt(diff, 1)})}</span><br>
                ${t('before')} ${fmt(baseKm, 1)} ${t('km')} → ${t('after')} ${fmt(afterKm, 1)} ${t('km')} · ${t('savingPct', {p: fmt(pct, 0)})}
              </span>
            </div>` : `
            <div class="note">${t('mapNote')}. ${t('routeSub')}</div>`}
          <button class="btn primary" id="recalcBtn" style="width:100%;justify-content:center;margin-top:12px">
            ${state.routeAfter ? t('recalcAgain') : t('recalc')}
          </button>
        </div>
      </section>
    </div>
  </div>`;
}

function mapSvg(order) {
  const pts = order.map(id => byId(STOPS, id));
  const path = [DEPOT].concat(pts).map(p => p.x + ',' + p.y).join(' ');
  const labels = pts.map((p, i) => `
    <g>
      <circle cx="${p.x}" cy="${p.y}" r="15" fill="var(--brand)" stroke="#fff" stroke-width="2.5"/>
      <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${i + 1}</text>
      <text x="${p.x}" y="${p.y - 22}" text-anchor="middle" font-size="11.5" fill="#40514d" font-weight="600">${L(p.area)}</text>
    </g>`).join('');
  return `<svg class="map" viewBox="0 0 640 380" role="img" aria-label="${t('routeTitle')}">
    <defs>
      <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="#e8eeec" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="640" height="380" fill="#f8faf9"/>
    <rect width="640" height="380" fill="url(#g)"/>
    <polyline points="${path}" fill="none" stroke="var(--brand)" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="9 7" opacity=".85"/>
    <g>
      <rect x="${DEPOT.x - 17}" y="${DEPOT.y - 17}" width="34" height="34" rx="9" fill="var(--accent)" stroke="#fff" stroke-width="2.5"/>
      <path d="M${DEPOT.x - 9} ${DEPOT.y + 1} L${DEPOT.x} ${DEPOT.y - 9} L${DEPOT.x + 9} ${DEPOT.y + 1} L${DEPOT.x + 9} ${DEPOT.y + 10} L${DEPOT.x - 9} ${DEPOT.y + 10} Z" fill="#3a2c00"/>
      <text x="${DEPOT.x}" y="${DEPOT.y + 34}" text-anchor="middle" font-size="11.5" fill="#7a5a00" font-weight="700">${t('depot')}</text>
    </g>
    ${labels}
  </svg>`;
}

function recalcRoute() {
  if (state.routeAfter) {
    state.routeAfter = null;
    toast(t('current'));
    render();
    return;
  }
  const nn = nearestNeighbour(DEPOT, state.route);
  state.routeAfter = twoOpt(nn);
  state.recalcCount += 1;
  toast(t('recalcDone') + ' · ' + t('saving', {km: fmt(routeTotal(state.route) - routeTotal(state.routeAfter), 1)}));
  render();
}

/* ---------- settlements ---------- */
function settleScreen() {
  const rows = DRIVERS.map(d => {
    const os = ORDERS.filter(o => o.driver === d.id);
    return {d, orders: d.done + os.length, collected: d.collected, handover: d.handover, diff: d.handover - d.collected};
  });
  const cashTotal = rows.reduce((a, r) => a + r.collected, 0);
  const handTotal = rows.reduce((a, r) => a + r.handover, 0);
  const shopRows = SHOPS.map(sh => {
    const os = ORDERS.filter(o => o.shop === sh.id);
    const value = os.reduce((a, o) => a + o.amount, 0);
    const fee = value * sh.fee;
    const collected = os.filter(o => o.status === 'done').reduce((a, o) => a + o.amount, 0);
    return {sh, n: os.length, value, fee, owed: value - fee, collected, open: value - collected};
  });
  const cashShops = shopRows.reduce((a, r) => a + r.collected, 0);
  const openShops = shopRows.reduce((a, r) => a + r.open, 0);
  const valueTotal = shopRows.reduce((a, r) => a + r.value, 0);
  const feeTotal = shopRows.reduce((a, r) => a + r.fee, 0);
  const owedTotal = shopRows.reduce((a, r) => a + r.owed, 0);

  return `
  <div class="kpis">
    ${kpi(t('cashTotal'), money(cashTotal), t('today'))}
    ${kpi(t('thHandover'), money(handTotal), t('total'))}
    ${kpi(t('owedTotal'), money(owedTotal), t('feesTotal') + ' ' + money(feeTotal))}
    ${kpi(t('thDiff'), money(Math.abs(handTotal - cashTotal)), handTotal >= cashTotal ? t('balanced') : t('short', {v: money(cashTotal - handTotal)}))}
  </div>
  <div class="grid settle">
    <section class="card">
      <div class="hd"><h2>${t('byDriver')}</h2><div class="sub">${t('settleSub')}</div></div>
      <div class="bd tight">
        <table>
          <thead><tr><th>${t('thDriver')}</th><th class="right">${t('thOrdersN')}</th>
            <th class="right">${t('thCollected')}</th><th class="right">${t('thHandover')}</th><th class="right">${t('thDiff')}</th></tr></thead>
          <tbody>
            ${rows.map(r => {
              const d = Math.abs(r.diff) < 0.005;
              return `<tr>
                <td><b>${L(r.d.name)}</b><div class="area">${L(r.d.area)}</div></td>
                <td class="right">${fmt(r.orders, 0)}</td>
                <td class="right money">${money(r.collected)}</td>
                <td class="right money">${money(r.handover)}</td>
                <td class="right money ${d ? 'diff-pos' : 'diff-neg'}">${d ? t('balanced') : (r.diff < 0 ? t('short', {v: money(Math.abs(r.diff))}) : t('over', {v: money(r.diff)}))}</td>
              </tr>`;
            }).join('')}
            <tr><td><b>${t('total')}</b></td><td class="right">${fmt(rows.reduce((a, r) => a + r.orders, 0), 0)}</td>
              <td class="right money">${money(cashTotal)}</td><td class="right money">${money(handTotal)}</td>
              <td class="right money ${Math.abs(handTotal - cashTotal) < 0.005 ? 'diff-pos' : 'diff-neg'}">${Math.abs(handTotal - cashTotal) < 0.005 ? t('balanced') : money(Math.abs(handTotal - cashTotal))}</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="card">
      <div class="hd"><h2>${t('byShop')}</h2><div class="sub">${t('settleSub')}</div></div>
      <div class="bd tight">
        <table>
          <thead><tr><th>${t('thShop')}</th><th class="right">${t('thShopOrders')}</th>
            <th class="right">${t('thCommission')}</th><th class="right">${t('thOwed')}</th>
            <th class="right">${t('thCash')}</th><th class="right">${t('thShort')}</th></tr></thead>
          <tbody>
            ${shopRows.map(r => `<tr>
              <td><b>${L(r.sh.name)}</b><div class="area">${L(r.sh.area)} · ${fmt(r.sh.fee * 100, 0)}%</div></td>
              <td class="right money">${money(r.value)}</td>
              <td class="right money">${money(r.fee)}</td>
              <td class="right money">${money(r.owed)}</td>
              <td class="right money">${money(r.collected)}</td>
              <td class="right money" style="color:${r.open > 0.005 ? 'var(--warn)' : 'var(--ok)'}">${r.open > 0.005 ? money(r.open) : t('balanced')}</td>
            </tr>`).join('')}
            <tr><td><b>${t('total')}</b></td><td class="right money">${money(valueTotal)}</td>
              <td class="right money">${money(feeTotal)}</td><td class="right money">${money(owedTotal)}</td>
              <td class="right money">${money(cashShops)}</td><td class="right money" style="color:var(--warn)">${money(openShops)}</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <div class="note" style="margin-top:14px">${t('settleNote')}</div>`;
}

render();
