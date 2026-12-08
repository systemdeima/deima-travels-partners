{
const D = window.DT;
const LANGS = ['en', 'ko', 'ja'];
const IX = { en: 0, ko: 1, ja: 2 };

/* Interface text: [English, Korean, Japanese] */
const S = {
  home: ['Home', '홈', 'ホーム'], tours: ['Tours', '투어 상품', 'ツアー'], compare: ['Compare', '투어 비교', 'ツアー比較'],
  services: ['Services', '서비스', 'サービス'], how: ['How it works', '진행 절차', 'ご利用の流れ'], contact: ['Contact', '문의', 'お問い合わせ'],
  partner: ['Become a partner', '파트너 등록', 'パートナー登録'],
  heroEy: ['B2B · for travel agencies & tour operators', 'B2B · 해외 여행사와 투어 운영사 전용', 'B2B · 海外の旅行会社・ツアーオペレーターの皆さまへ'],
  heroA: ['Your ground partner in', '스리랑카 현지,', 'スリランカの'],
  heroB: ['Sri Lanka', '믿을 수 있는 지상 파트너', '現地パートナーとして。'],
  heroLead: ['You sell the trip. We run every kilometre on the island: hotels, private chauffeur transport, sightseeing and experiences, from one partner desk in Colombo.', '상품 판매는 귀사가, 섬 안의 모든 일정은 저희가. 호텔, 전용 차량과 기사, 관광과 체험까지 콜롬보의 파트너 데스크 한 곳에서 책임집니다.', '販売は御社、島内のすべての手配は私たちに。ホテル、専用車とドライバー、観光・体験まで、コロンボのパートナーデスクが一括で対応します。'],
  seeTours: ['See the 6 tours', '투어 6종 보기', '6つのツアーを見る'],
  prev: ['Previous', '이전', '前へ'], next: ['Next', '다음', '次へ'],
  trust: [
    [['IATA Accredited', 'IATA 공인', 'IATA公認'], ['Air ticketing in-house', '항공권 자체 발권', '航空券を自社発券']],
    [['Tourism Licensed', '관광청 인가', '観光局認可'], ['Sri Lanka Tourism', '스리랑카 관광청', 'スリランカ観光局']],
    [['Partner rates', '파트너 요금', 'パートナー料金'], ['Group and series terms', '그룹·시리즈 조건 협의', '団体・シリーズ条件をご相談']],
    [['Airport welcome', '공항 환영 서비스', '空港でのお出迎え'], ['Garlands and meet-and-assist', '화환 환영과 수속 지원', '花輪のお出迎えとサポート']],
    [['24/7 support', '24시간 지원', '24時間サポート'], ['While your guests travel', '여행 중 언제든지', 'ご旅行中いつでも']],
    [['EN · 한국어 · 日本語', 'EN · 한국어 · 日本語', 'EN · 한국어 · 日本語'], ['Tours in your language', '귀사 언어로 된 투어 정보', '御社の言語でツアー情報']]
  ],
  toursEy: ['Signature tours · 7 days / 6 nights', '시그니처 투어 · 7일 / 6박', 'シグネチャーツアー · 7日間 / 6泊'],
  toursA: ['Six ready-to-sell', '바로 판매할 수 있는', 'すぐに販売できる'], toursB: ['itineraries', '일정 6종', '6つの行程'],
  toursLead: ['Every tour starts and ends in Colombo and runs in a private air-conditioned vehicle with an English-speaking chauffeur. All can be shortened, extended or upgraded.', '모든 일정은 콜롬보에서 시작하고 끝나며, 영어 가능 기사와 전용 에어컨 차량으로 진행됩니다. 단축·연장·업그레이드가 가능합니다.', 'すべてコロンボ発着、英語を話すドライバーと専用エアコン車で巡ります。短縮・延泊・アップグレードも承ります。'],
  dur: ['7D / 6N', '7일 / 6박', '7日間 / 6泊'], from: ['From', '1인', 'お一人様'], pp: ['per person', '부터', 'から'],
  bestFor: ['Best for', '추천', 'おすすめ'],
  cmpEy: ['At a glance', '한눈에 보기', 'ひと目でわかる'], cmpH: ['Compare all six tours', '6개 투어 비교', '6つのツアーを比較'],
  cTour: ['Tour', '투어', 'ツアー'], cStops: ['Overnight stops', '숙박지', '宿泊地'], cMom: ['Highlights', '하이라이트', 'ハイライト'],
  cPace: ['Pace', '일정 강도', 'ペース'], cMeals: ['Meals', '식사', '食事'], cPrice: ['Per person', '1인 요금', 'お一人様'],
  cmpNote: ['Per person sharing a double or twin room, in USD, as published in each itinerary. Rates change with hotel, tax, fuel and currency changes; partner and group terms on request.', '2인 1실 기준 1인 요금(USD)이며 각 일정표에 공시된 금액입니다. 호텔·세금·유류·환율 변동에 따라 바뀔 수 있으며, 파트너 및 그룹 조건은 문의해 주세요.', '2名1室利用時のお一人様料金（USD）で、各行程表の記載額です。ホテル・税金・燃料・為替の変動により変わる場合があります。パートナー・団体条件はお問い合わせください。'],
  svcEy: ['Beyond the packages', '패키지 그 이상', 'パッケージ以外にも'], svcA: ['One desk for', '하나의 데스크에서', 'ひとつの窓口で'], svcB: ['everything else', '모든 것을', 'すべてを'],
  svc: [
    [['Ground handling', '지상 수배', '地上手配'], ['Airport meet-and-greet, hotels from heritage bungalows to beach resorts, and private chauffeurs for any group size.', '공항 영접, 헤리티지 방갈로부터 해변 리조트까지 호텔, 인원에 맞춘 전용 기사 차량.', '空港でのお出迎え、歴史あるバンガローからビーチリゾートまでのホテル、人数に合わせた専用車。']],
    [['Groups, MICE & events', '그룹 · MICE · 이벤트', '団体・MICE・イベント'], ['Incentive trips, conferences and destination weddings, planned end to end on the island.', '인센티브 여행, 컨퍼런스, 데스티네이션 웨딩을 처음부터 끝까지 기획합니다.', '報奨旅行、会議、海外ウェディングを島内で一貫して手配します。']],
    [['Flights, visas & add-ons', '항공 · 비자 · 추가 일정', '航空券・ビザ・追加プラン'], ['IATA ticketing, Sri Lanka visa guidance and a Maldives extension for any tour.', 'IATA 항공권 발권, 스리랑카 비자 안내, 모든 투어에 몰디브 연장 가능.', 'IATA航空券発券、スリランカのビザ案内、どのツアーにもモルディブ延泊を追加可能。']]
  ],
  howA: ['Four steps to your', '첫 예약까지', '初めてのご予約まで'], howB: ['first booking', '4단계', '4ステップ'],
  steps: [
    [['Register your agency', '여행사 등록', '旅行会社のご登録'], ['Tell us your markets and the travellers you send.', '주요 시장과 고객층을 알려주세요.', '主な市場とお客さまの層をお知らせください。']],
    [['Get the partner kit', '파트너 키트 받기', 'パートナーキットの受け取り'], ['Partner rates, itinerary PDFs and photos for all six tours.', '6개 투어의 파트너 요금, 일정표 PDF와 사진.', '6ツアーのパートナー料金、行程表PDF、写真。']],
    [['Send an enquiry', '견적 요청', 'お見積もり依頼'], ['Dates, travellers and hotel category. We quote back with options.', '날짜, 인원, 호텔 등급을 보내주시면 옵션과 함께 견적을 드립니다.', '日程・人数・ホテルのランクをお送りいただければ、選択肢とともにお見積もりします。']],
    [['We host, you shine', '현지 진행은 저희가', '現地はお任せください'], ['Confirmed hotels, chauffeur and 24/7 support from arrival to departure.', '확정된 호텔과 기사, 도착부터 출국까지 24시간 지원.', '確定したホテルとドライバー、到着から出国まで24時間サポート。']]
  ],
  kitH: ['Get the partner kit', '파트너 키트 받기', 'パートナーキットを受け取る'],
  kitP: ['Rates, itinerary PDFs and photos for all six tours.', '6개 투어의 요금, 일정표 PDF, 사진을 보내드립니다.', '6ツアーの料金、行程表PDF、写真をお送りします。'],
  kitBtn: ['Register now', '지금 등록하기', '今すぐ登録'],
  fAbout: ['Inbound tours and ground handling across Sri Lanka. A Deima Group company.', '스리랑카 전역의 인바운드 투어와 지상 수배. Deima Group 계열사.', 'スリランカ全土のインバウンドツアーと地上手配。Deima Groupの一員です。'],
  fLic: ['Licences', '인가', '認可'], fLic1: ['IATA Accredited', 'IATA 공인', 'IATA公認'], fLic2: ['Sri Lanka Tourism Licensed', '스리랑카 관광청 인가', 'スリランカ観光局認可'], fLic3: ['Licensed Travel Company', '정식 등록 여행사', '登録旅行会社'],
  fDesk: ['Inbound partner desk', '인바운드 파트너 데스크', 'インバウンド パートナーデスク'],
  fAddr: ['No. 483 1/1 Galle Road, Colombo 03, Sri Lanka', 'No. 483 1/1 Galle Road, Colombo 03, Sri Lanka', 'No. 483 1/1 Galle Road, Colombo 03, Sri Lanka'],
  fTag: ['Your Journey, Our Expertise', 'Your Journey, Our Expertise', 'Your Journey, Our Expertise'],
  /* tour page */
  fDur: ['Duration', '기간', '期間'], fDurV: ['7 days / 6 nights', '7일 / 6박', '7日間 / 6泊'],
  fStart: ['Start / end', '출발 / 도착', '発着'], fStartV: ['Colombo airport (CMB)', '콜롬보 공항 (CMB)', 'コロンボ空港（CMB）'],
  fTrans: ['Transport', '이동', '移動'], fTransV: ['Private A/C car + chauffeur', '전용 에어컨 차량 + 기사', '専用エアコン車＋ドライバー'],
  fHi: ['Highlight', '특징', '特徴'],
  routeH: ['The route', '이동 경로', 'ルート'], daysH: ['Day by day', '일자별 일정', '日程'],
  day: ['DAY', 'DAY', 'DAY'], night: ['Overnight', '숙박', '宿泊'], depart: ['Departure day', '출국일', '出国日'],
  hotH: ['Hotels', '호텔', 'ホテル'], hDay: ['Night', '박', '泊目'], hLoc: ['Location', '지역', '地域'], hHotel: ['Hotel', '호텔', 'ホテル'], hRoom: ['Room', '객실', '客室'],
  hNote: ['Deluxe rooms. Hotels are confirmed only once Deima confirms the booking; if one is unavailable we book a similar or next-best hotel and pass on any difference.', '디럭스 객실 기준입니다. 호텔은 예약 확정 후에 확정되며, 만실 시 동급 또는 차상위 호텔로 수배하고 차액을 반영합니다.', 'デラックスルーム利用。ホテルはご予約確定後に確定します。満室の場合は同等またはそれに次ぐホテルを手配し、差額を反映します。'],
  incH: ['Included', '포함 사항', '含まれるもの'], excH: ['Not included', '불포함 사항', '含まれないもの'], freeH: ['Complimentary', '무료 제공', '無料サービス'],
  terms: ['Check-in 14:00, check-out 12:00. Rates include only what is listed and may change with government, hotel or airline policy, taxes, fuel or currency.', '체크인 14:00, 체크아웃 12:00. 요금에는 명시된 항목만 포함되며, 정부·호텔·항공사 정책, 세금, 유류, 환율에 따라 변경될 수 있습니다.', 'チェックイン14:00、チェックアウト12:00。料金には記載項目のみ含まれ、政府・ホテル・航空会社の方針、税金、燃料、為替により変更される場合があります。'],
  rateEy: ['Package rate', '패키지 요금', 'パッケージ料金'],
  rateNote: ['per person, sharing a double or twin room', '2인 1실 기준 1인 요금', '2名1室利用時のお一人様'],
  rateTerms: ['Partner, group and series terms on request.', '파트너·그룹·시리즈 조건은 문의해 주세요.', 'パートナー・団体・シリーズ条件はお問い合わせください。'],
  quote: ['Request a quote', '견적 요청하기', 'お見積もりを依頼'], pdf: ['Itinerary PDF', '일정표 PDF', '行程表PDF'],
  mine: ['Make it yours', '맞춤 일정', 'カスタマイズ'],
  mineP: ['Add nights, swap hotels, add a Maldives extension or turn it into a group or incentive tour.', '숙박 추가, 호텔 변경, 몰디브 연장, 그룹·인센티브 투어로의 변경이 가능합니다.', '延泊、ホテル変更、モルディブ延泊、団体・報奨旅行へのアレンジが可能です。'],
  moreA: ['More', '다른', 'ほかの'], moreB: ['signature tours', '시그니처 투어', 'シグネチャーツアー'],
  /* partner page */
  pEy: ['Partner programme', '파트너 프로그램', 'パートナープログラム'],
  pA: ['Sell Sri Lanka with a team', '스리랑카 현지 팀과 함께', '現地チームと一緒に'], pB: ['already there', '스리랑카를 판매하세요', 'スリランカを販売しませんか'],
  pLead: ['Register your agency and the partner desk will send the kit and contact you.', '여행사를 등록하시면 파트너 데스크가 키트를 보내드리고 연락드립니다.', 'ご登録いただくと、パートナーデスクよりキットをお送りし、ご連絡いたします。'],
  tiles: [
    [['Partner rates', '파트너 요금', 'パートナー料金'], ['For all six tours, by group size', '6개 투어, 인원별 요금', '6ツアー、人数別の料金']],
    [['Itinerary PDFs', '일정표 PDF', '行程表PDF'], ['Day-by-day plans with hotels', '호텔이 포함된 일자별 일정', 'ホテル付きの日程表']],
    [['Photo pack', '사진 자료', '写真素材'], ['For brochures and social posts', '브로셔와 SNS용', 'パンフレット・SNS用']],
    [['Your contact', '전담 담당자', '専任担当者'], ['A named person on the partner desk', '파트너 데스크의 전담 담당자', 'パートナーデスクの専任担当']]
  ],
  prefer: ['Prefer email?', '이메일로 문의하시겠어요?', 'メールでのお問い合わせ'],
  formH: ['Register your agency', '여행사 등록', '旅行会社のご登録'],
  lCo: ['Company name', '회사명', '会社名'], lCountry: ['Country', '국가', '国'], lWeb: ['Website', '웹사이트', 'ウェブサイト'],
  lName: ['Contact person', '담당자', 'ご担当者'], lTitle: ['Job title', '직함', '役職'], lMail: ['Work email', '업무용 이메일', '業務用メールアドレス'],
  lPhone: ['Phone / KakaoTalk / LINE', '전화 / 카카오톡 / LINE', '電話 / カカオトーク / LINE'], lVol: ['Travellers per year', '연간 송객 인원', '年間送客数'],
  lLang: ['Preferred language', '희망 언어', 'ご希望の言語'], lTours: ['Tours you’re interested in', '관심 있는 투어', 'ご関心のあるツアー'],
  lMice: ['MICE & groups', 'MICE · 그룹', 'MICE・団体'], lMsg: ['Anything we should know?', '전달하실 내용', 'その他ご要望'],
  msgPh: ['Markets, seasons, typical group size…', '주요 시장, 시즌, 평균 인원 등', '主な市場、シーズン、平均人数など'],
  coPh: ['Your agency’s registered name', '등록된 회사명', '登記上の会社名'],
  countries: [['South Korea', '대한민국', '韓国'], ['Japan', '일본', '日本'], ['Other', '기타', 'その他']],
  vols: [['Under 100', '100명 미만', '100名未満'], ['100–500', '100–500명', '100〜500名'], ['500–2,000', '500–2,000명', '500〜2,000名'], ['2,000+', '2,000명 이상', '2,000名以上']],
  send: ['Prepare my registration', '등록 내용 만들기', '登録内容を作成'],
  need: ['Please fill this in.', '입력해 주세요.', 'ご入力ください。'],
  badMail: ['Please enter a valid email.', '올바른 이메일을 입력해 주세요.', '正しいメールアドレスをご入力ください。'],
  doneH: ['Almost done: send it to the partner desk', '마지막 단계: 파트너 데스크로 보내주세요', 'あと一歩：パートナーデスクへお送りください'],
  doneP: ['Open it in your email app, or copy it and send it to inboundtravel@deimagroup.com.', '이메일 앱에서 열거나, 복사해서 inboundtravel@deimagroup.com 으로 보내주세요.', 'メールアプリで開くか、コピーして inboundtravel@deimagroup.com へお送りください。'],
  openMail: ['Open in email', '이메일로 열기', 'メールで開く'], copy: ['Copy text', '텍스트 복사', 'テキストをコピー'], copied: ['Copied', '복사됨', 'コピーしました'],
  subj: ['Partner registration', '파트너 등록', 'パートナー登録']
};

let lang = 'en', view = 'home', pick = null;
const t = (a) => (Array.isArray(a) ? (a[IX[lang]] ?? a[0]) : a);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = (a) => esc(t(a));
const P = (name) => esc(t(D.places[name] || [name]));
const usd = (n) => 'USD ' + n.toLocaleString('en-US');
const tour = (id) => D.tours.find((x) => x.id === id);
const icon = {
  check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 12l5 5L19 7"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#8A9BB8" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
  gift: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#3FA9F5" stroke-width="2" stroke-linecap="round"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/></g></svg>',
  arrow: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;margin-top:2px"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></g></svg>',
  bed: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px"><path fill="none" stroke="#1E5BD8" stroke-width="2" stroke-linecap="round" d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/></svg>',
  car: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h2l1-5h12l1 5h2M6 17v2M18 17v2M7 12l1.5-4h7L17 12"/></g></svg>',
  ppl: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.8-3.5 3.2-5 6-5s5.2 1.5 6 5M15 15c3 0 5 1.5 6 5"/></g></svg>',
  plane: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z"/></svg>',
  doc: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="width:28px;height:28px"><g fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/></g></svg>'
};

/* ---------- views ---------- */
function vHome() {
  const slides = D.tours.map((x, i) => `<button class="slide" data-tour="${x.id}"><img src="${x.img}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}"><span><b class="t bb">${T(x.theme)}</b><small>${T(S.dur)}</small></span></button>`).join('');
  const trust = S.trust.map(([a, b]) => `<li class="card"><span class="ib">${icon.check}</span><span><b>${T(a)}</b><small>${T(b)}</small></span></li>`).join('');
  const cards = D.tours.map((x) => `<button class="tc" data-tour="${x.id}">
    <div class="ph"><img src="${x.img}" alt="" loading="lazy"><span class="tag l">${T(x.theme)}</span><span class="tag r">${T(S.dur)}</span></div>
    <div class="bd"><h3>${T(x.name)}</h3><p class="rt">${icon.pin}${x.route.slice(1, -1).map(P).join(' · ')}</p><p class="bl">${T(x.blurb)}</p>
    <div class="ft2"><span class="pr">${T(S.from)} <b>${usd(x.price)}</b></span><span class="pr" style="text-align:right">${T(S.bestFor)}<b style="font-size:14px;white-space:normal">${T(x.best)}</b></span><span class="go">${icon.arrow}</span></div></div></button>`).join('');
  const rows = D.tours.map((x) => `<tr><td><button data-tour="${x.id}">${T(x.name)}</button></td>
    <td data-l="${T(S.cStops)}">${uniq(x.hotels.map((h) => h[0])).map(P).join(', ')}</td>
    <td data-l="${T(S.cMom)}">${T(x.moments)}</td>
    <td data-l="${T(S.cPace)}"><span class="pill">${T(x.pace)}</span></td>
    <td data-l="${T(S.cMeals)}">${T(x.meals)}</td>
    <td data-l="${T(S.cPrice)}" class="num">${usd(x.price)}</td></tr>`).join('');
  const svcIc = [icon.car, icon.ppl, icon.plane];
  const svc = S.svc.map(([h, p], i) => `<div class="card"><span class="ib">${svcIc[i]}</span><h3 class="bb">${T(h)}</h3><p>${T(p)}</p></div>`).join('');
  const steps = S.steps.map(([h, p], i) => `<li class="card"><span class="bb">0${i + 1}</span><h3>${T(h)}</h3><p>${T(p)}</p></li>`).join('');
  return `
<section class="hero"><div class="box">
<img class="bg" src="img/hero-home.jpg" alt="" fetchpriority="high">
<div class="veil"></div>
<div class="w in">
<div>
<p class="ey ey-line">${T(S.heroEy)}</p>
<h1 class="bb">${T(S.heroA)} <span class="sc">${T(S.heroB)}</span></h1>
<p class="lead">${T(S.heroLead)}</p>
<div class="acts"><a class="btn" href="#partner" data-go="partner">${T(S.partner)} ${icon.arrow}</a><button class="btn ghost" data-scroll="tours">${T(S.seeTours)}</button></div>
</div>
<div class="rail"><div class="dots"></div>
<div class="track" id="track">${slides}</div>
<div class="ctrl"><button id="pv" aria-label="${T(S.prev)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M15 6l-6 6 6 6"/></svg></button><button id="nx" aria-label="${T(S.next)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M9 6l6 6-6 6"/></svg></button><span class="ln"></span><span class="n"><span id="cnt">01</span><small> / 06</small></span></div>
</div>
</div></div></section>

<section class="w"><ul class="trust">${trust}</ul></section>

<section class="dark" id="tours" style="margin-top:28px"><div class="w band">
<div class="center"><p class="ey">${T(S.toursEy)}</p><h2 class="h2 bb">${T(S.toursA)} <span class="sc">${T(S.toursB)}</span></h2><p class="lead2">${T(S.toursLead)}</p></div>
<div class="tgrid">${cards}</div>
</div></section>

<section class="w" id="compare" style="padding-top:clamp(64px,8vw,96px)">
<p class="ey">${T(S.cmpEy)}</p><h2 class="h2 bb">${T(S.cmpH)}</h2>
<div class="cmp"><table><thead><tr><th>${T(S.cTour)}</th><th>${T(S.cStops)}</th><th>${T(S.cMom)}</th><th>${T(S.cPace)}</th><th>${T(S.cMeals)}</th><th style="text-align:right">${T(S.cPrice)}</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="note">${T(S.cmpNote)}</p>
</section>

<section class="w" id="services" style="padding-top:clamp(72px,9vw,110px)">
<div class="center"><p class="ey">${T(S.svcEy)}</p><h2 class="h2 bb">${T(S.svcA)} <span class="sc">${T(S.svcB)}</span></h2></div>
<div class="svc">${svc}</div>
</section>

<section class="w" id="how" style="padding-top:clamp(72px,9vw,110px);padding-bottom:clamp(64px,8vw,100px)">
<h2 class="h2 bb">${T(S.howA)} <span class="sc">${T(S.howB)}</span></h2>
<ol class="steps">${steps}</ol>
</section>

<section class="kit" id="contact"><img src="img/kit-band.jpg" alt="" loading="lazy"><div class="w in">
<div style="display:flex;align-items:center;gap:18px"><span style="width:60px;height:60px;border-radius:18px;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;flex:none">${icon.doc}</span><div><h2>${T(S.kitH)}</h2><p>${T(S.kitP)}</p></div></div>
<a class="btn sky" href="#partner" data-go="partner">${T(S.kitBtn)} ${icon.arrow}</a>
</div></section>`;
}

function uniq(a) { return a.filter((v, i) => a.indexOf(v) === i); }

function vTour(x) {
  const inc = D.common.inc.concat(x.inc || []);
  const exc = D.common.exc.concat(x.exc || []);
  const free = D.common.free.concat(x.free || []);
  const li = (arr, ic) => arr.map((a) => `<li>${ic}<span>${T(a)}</span></li>`).join('');
  const days = x.days.map((d, i) => {
    const h = x.hotels[i];
    const stay = h ? `${T(S.night)} · ${P(h[0])}` : T(S.depart);
    return `<li class="card"><div class="dn"><small>${T(S.day)}</small><b>${i + 1}</b></div><div><h4>${dayTitle(d[0])}</h4><p>${T(d[1])}</p><span class="stay">${icon.bed}${stay}</span></div></li>`;
  }).join('');
  const hot = x.hotels.map((h, i) => `<tr><td>${i + 1}</td><td>${P(h[0])}</td><td>${esc(h[1])}</td><td>Deluxe</td></tr>`).join('');
  const more = D.tours.filter((o) => o.id !== x.id).map((o) => `<button data-tour="${o.id}"><img src="${o.img}" alt="" loading="lazy"><span class="bb">${T(o.theme)}</span></button>`).join('');
  const facts = [[S.fDur, S.fDurV], [S.fStart, S.fStartV], [S.fTrans, S.fTransV], [S.cMeals, x.meals], [S.cPace, x.pace], [S.bestFor, x.best], [S.fHi, x.key]];
  return `
<section class="thero"><div class="box"><img src="${x.hero}" alt="" fetchpriority="high">
<div class="w"><p class="crumb"><button data-go="home" data-then="tours">${T(S.tours)}</button> / ${T(x.theme)}</p><h1 class="bb">${T(x.name)}</h1></div>
</div></section>
<div class="w"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('')}</dl></div>
<div class="w tlay">
<div>
<p class="intro">${T(x.intro)}</p>
<h2 class="h3 bb">${T(S.routeH)}</h2>
<ol class="route card">${x.route.map((r) => `<li><span>${P(r)}</span></li>`).join('')}</ol>
<h2 class="h3 bb">${T(S.daysH)}</h2>
<ol class="days">${days}</ol>
<h2 class="h3 bb">${T(S.hotH)}</h2>
<div class="card htab"><table><thead><tr><th>${T(S.hDay)}</th><th>${T(S.hLoc)}</th><th>${T(S.hHotel)}</th><th>${T(S.hRoom)}</th></tr></thead><tbody>${hot}</tbody></table></div>
<p class="note">${T(S.hNote)}</p>
<div class="ie" style="margin-top:36px">
<div class="card"><h4>${T(S.incH)}</h4><ul style="color:#1E5BD8">${li(inc, icon.check)}</ul></div>
<div class="card x"><h4>${T(S.excH)}</h4><ul>${li(exc, icon.x)}</ul></div>
<div class="card f"><h4>${T(S.freeH)}</h4><ul>${li(free, icon.gift)}</ul></div>
</div>
<p class="note">${T(S.terms)}</p>
</div>
<aside class="side">
<div class="price"><p class="ey">${T(S.rateEy)}</p><p class="amt"><small>USD</small>${x.price.toLocaleString('en-US')}</p><p>${T(S.rateNote)} · ${T(x.meals)}</p><p>${T(S.rateTerms)}</p>
<button class="btn sky" data-quote="${x.id}">${T(S.quote)}</button>
${D.pdfs ? `<a class="btn line" href="${x.pdf}" target="_blank" rel="noopener">${T(S.pdf)}</a>` : ''}
</div>
<div class="card" style="padding:22px;font-size:15px;color:#2C3D63"><b style="color:var(--navy)">${T(S.mine)}</b><p style="margin:6px 0 0">${T(S.mineP)}</p>
<p style="margin:12px 0 0;font-size:14px">inboundtravel@deimagroup.com<br>+94 112 366 966 · +94 713 321 321</p></div>
</aside>
</div>
<section class="dark"><div class="w" style="padding-top:56px;padding-bottom:64px">
<h2 class="h2 bb">${T(S.moreA)} <span class="sc">${T(S.moreB)}</span></h2>
<div class="more">${more}</div>
</div></section>`;
}
function dayTitle(a) { return T(a).replace(/→/g, '<span aria-hidden="true" style="color:#7AA3D9"> → </span>'); }

function vPartner() {
  const tiles = S.tiles.map(([a, b]) => `<li><b>${T(a)}</b><span>${T(b)}</span></li>`).join('');
  const chips = D.tours.map((x) => `<label><input type="checkbox" name="tours" value="${esc(x.name[0])}" ${pick === x.id ? 'checked' : ''}>${T(x.theme)}</label>`).join('') +
    `<label><input type="checkbox" name="tours" value="MICE & groups">${T(S.lMice)}</label>`;
  const opt = (arr) => arr.map((o) => `<option value="${esc(o[0])}">${T(o)}</option>`).join('');
  return `
<section class="pwrap"><div class="pbox"><img src="img/partner-bg.jpg" alt="">
<div class="w pin">
<div>
<p class="ey">${T(S.pEy)}</p>
<h1 class="bb">${T(S.pA)} <span class="sc">${T(S.pB)}</span></h1>
<p style="margin:16px 0 0;font-size:17.5px;color:rgba(255,255,255,.86)">${T(S.pLead)}</p>
<ul class="tiles">${tiles}</ul>
<p style="margin:26px 0 0;font-size:14.5px;line-height:1.8;color:rgba(255,255,255,.82)">${T(S.prefer)} <a href="mailto:inboundtravel@deimagroup.com" style="color:#fff">inboundtravel@deimagroup.com</a><br>+94 112 366 966 · +94 713 321 321</p>
</div>
<form class="form" id="reg" novalidate>
<h2 class="bb">${T(S.formH)}</h2>
<label class="f full">${T(S.lCo)} *<input name="company" id="f-company" placeholder="${T(S.coPh)}" required autocomplete="organization"><span class="err" hidden></span></label>
<label class="f">${T(S.lCountry)}<select name="country">${opt(S.countries)}</select></label>
<label class="f">${T(S.lWeb)}<input name="website" type="url" placeholder="https://" autocomplete="url"></label>
<label class="f">${T(S.lName)} *<input name="name" required autocomplete="name"><span class="err" hidden></span></label>
<label class="f">${T(S.lTitle)}<input name="title" autocomplete="organization-title"></label>
<label class="f">${T(S.lMail)} *<input name="email" type="email" required autocomplete="email"><span class="err" hidden></span></label>
<label class="f">${T(S.lPhone)}<input name="phone" autocomplete="tel"></label>
<label class="f">${T(S.lVol)}<select name="volume">${opt(S.vols)}</select></label>
<label class="f">${T(S.lLang)}<select name="language"><option value="English">English</option><option value="Korean" ${lang === 'ko' ? 'selected' : ''}>한국어</option><option value="Japanese" ${lang === 'ja' ? 'selected' : ''}>日本語</option></select></label>
<fieldset class="full"><legend>${T(S.lTours)}</legend><div class="chips">${chips}</div></fieldset>
<label class="f full">${T(S.lMsg)}<textarea name="message" rows="3" placeholder="${T(S.msgPh)}"></textarea></label>
<button class="btn full" type="submit" style="min-height:56px;font-size:16.5px">${T(S.send)}</button>
<div class="done" id="done" hidden></div>
</form>
</div></div></section>`;
}

function footer() {
  return `<div class="w grid">
<div><img src="img/logo-white.png" alt="Deima Travels" width="499" height="160" style="height:54px;width:auto"><p>${T(S.fAbout)}</p></div>
<div><b>${T(S.tours)}</b><p>${D.tours.map((x) => `<a href="#${pre()}tour-${x.id}" data-tour="${x.id}" style="color:rgba(255,255,255,.8);text-decoration:none">${T(x.theme)}</a>`).join('<br>')}</p></div>
<div><b>${T(S.fLic)}</b><p>${T(S.fLic1)}<br>${T(S.fLic2)}<br>${T(S.fLic3)}</p></div>
<div><b>${T(S.fDesk)}</b><p><a href="mailto:inboundtravel@deimagroup.com">inboundtravel@deimagroup.com</a><br>+94 112 366 966<br>+94 713 321 321<br>${T(S.fAddr)}</p></div>
</div><div class="w bot">© ${new Date().getFullYear()} Deima Travels &amp; Tours · ${T(S.fTag)} · <a href="https://deimagroup.com" style="color:rgba(255,255,255,.8)">deimagroup.com</a></div>`;
}

/* ---------- routing: #[ko-|ja-]view ---------- */
function pre() { return lang === 'en' ? '' : lang + '-'; }
function parse() {
  let h = (location.hash || '').slice(1), l = null;
  const m = h.match(/^(en|ko|ja)(?:-|$)(.*)$/);
  if (m) { l = m[1]; h = m[2]; }
  return { l, v: h || 'home' };
}
function setHash(v) {
  const target = '#' + (v === 'home' ? (lang === 'en' ? 'home' : lang) : pre() + v);
  if (location.hash !== target) { history.pushState(null, '', target); }
  render(true);
}
function savedLang() { try { return localStorage.getItem('dt-lang'); } catch (e) { return null; } }
function keepLang() { try { localStorage.setItem('dt-lang', lang); } catch (e) { /* storage unavailable */ } }

const app = document.getElementById('app');
function render(scrollTop) {
  const r = parse();
  lang = r.l || savedLang() || guess();
  if (!LANGS.includes(lang)) lang = 'en';
  view = r.v;
  document.documentElement.lang = lang;
  let html, title = 'Deima Travels Partners';
  if (view.startsWith('tour-') && tour(view.slice(5))) { const x = tour(view.slice(5)); html = vTour(x); title = t(x.name) + ' · Deima Travels'; }
  else if (view === 'partner') { html = vPartner(); title = t(S.partner) + ' · Deima Travels'; }
  else { view = 'home'; html = vHome(); }
  app.innerHTML = html;
  document.title = title;
  document.getElementById('foot').innerHTML = footer();
  chrome();
  if (scrollTop) window.scrollTo(0, 0);
  if (view === 'home') carousel();
  if (view === 'partner') formInit();
}
function guess() {
  const n = (navigator.language || 'en').toLowerCase();
  return n.startsWith('ko') ? 'ko' : n.startsWith('ja') ? 'ja' : 'en';
}

function chrome() {
  const nav = document.getElementById('nav');
  const items = [['home', S.home], ['tours', S.tours], ['compare', S.compare], ['services', S.services], ['how', S.how], ['contact', S.contact]];
  nav.innerHTML = items.map(([k, s]) => `<button data-nav="${k}" class="${(k === 'home' && view === 'home') || (k === 'tours' && view.startsWith('tour-')) ? 'on' : ''}">${T(s)}</button>`).join('') +
    `<button data-go="partner" class="mob ${view === 'partner' ? 'on' : ''}" style="color:#1E5BD8">${T(S.partner)}</button>`;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  const c = document.getElementById('ctaTop'); c.textContent = t(S.partner); c.href = '#' + pre() + 'partner';
}

function scrollToId(id) {
  const go = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  if (view !== 'home') { setHash('home'); requestAnimationFrame(go); } else go();
}

function carousel() {
  const tr = document.getElementById('track'); if (!tr) return;
  const cnt = document.getElementById('cnt');
  const step = (d) => { const s = tr.querySelector('.slide'); if (s) tr.scrollBy({ left: d * (s.offsetWidth + 14), behavior: 'smooth' }); };
  document.getElementById('pv').onclick = () => step(-1);
  document.getElementById('nx').onclick = () => step(1);
  tr.addEventListener('scroll', () => { const s = tr.querySelector('.slide'); if (!s) return; const i = Math.round(tr.scrollLeft / (s.offsetWidth + 14)); cnt.textContent = String(Math.min(i + 1, 6)).padStart(2, '0'); }, { passive: true });
  tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } });
}

function formInit() {
  const f = document.getElementById('reg'); if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    f.querySelectorAll('[required]').forEach((inp) => {
      const err = inp.parentElement.querySelector('.err');
      let msg = '';
      if (!inp.value.trim()) msg = t(S.need);
      else if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) msg = t(S.badMail);
      err.textContent = msg; err.hidden = !msg; inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg && ok) { inp.focus(); ok = false; }
    });
    if (!ok) return;
    const fd = new FormData(f);
    const tours = fd.getAll('tours').join(', ') || '—';
    const lines = [
      'Partner registration · Deima Travels',
      '', 'Company: ' + fd.get('company'), 'Country: ' + fd.get('country'), 'Website: ' + (fd.get('website') || '—'),
      'Contact: ' + fd.get('name') + (fd.get('title') ? ' (' + fd.get('title') + ')' : ''), 'Email: ' + fd.get('email'),
      'Phone / KakaoTalk / LINE: ' + (fd.get('phone') || '—'), 'Travellers per year: ' + fd.get('volume'),
      'Preferred language: ' + fd.get('language'), 'Tours of interest: ' + tours, '', 'Notes: ' + (fd.get('message') || '—')
    ];
    const body = lines.join('\n');
    const mail = 'mailto:inboundtravel@deimagroup.com?subject=' + encodeURIComponent(t(S.subj) + ' · ' + fd.get('company')) + '&body=' + encodeURIComponent(body);
    const box = document.getElementById('done');
    box.hidden = false;
    box.innerHTML = `<h3>${T(S.doneH)}</h3><p>${T(S.doneP)}</p><pre id="sum"></pre><div class="acts"><a class="btn" href="${mail}">${T(S.openMail)}</a><button type="button" class="btn ghost" id="cp">${T(S.copy)}</button></div>`;
    document.getElementById('sum').textContent = body;
    document.getElementById('cp').onclick = async (ev) => {
      try { await navigator.clipboard.writeText(body); ev.target.textContent = t(S.copied); }
      catch (err) { const r = document.createRange(); r.selectNodeContents(document.getElementById('sum')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    };
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-tour],[data-go],[data-nav],[data-scroll],[data-quote],[data-lang]');
  if (!el) return;
  const nav = document.getElementById('nav');
  if (el.dataset.lang) { lang = el.dataset.lang; keepLang(); setHashKeep(); return; }
  e.preventDefault();
  nav.classList.remove('open'); document.getElementById('menu').setAttribute('aria-expanded', 'false');
  if (el.dataset.tour) setHash('tour-' + el.dataset.tour);
  else if (el.dataset.quote) { pick = el.dataset.quote; setHash('partner'); }
  else if (el.dataset.go) { if (el.dataset.go === 'partner') pick = null; setHash(el.dataset.go); if (el.dataset.then) requestAnimationFrame(() => scrollToId(el.dataset.then)); }
  else if (el.dataset.scroll) scrollToId(el.dataset.scroll);
  else if (el.dataset.nav) { const k = el.dataset.nav; if (k === 'home') { setHash('home'); } else scrollToId(k); }
});
function setHashKeep() {
  const v = view === 'home' ? '' : view;
  const target = '#' + (lang === 'en' ? (v || 'home') : lang + (v ? '-' + v : ''));
  history.replaceState(null, '', target);
  render(false);
}
document.getElementById('menu').addEventListener('click', (e) => {
  const nav = document.getElementById('nav'); const open = nav.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open ? 'true' : 'false');
});
window.addEventListener('hashchange', () => render(true));
window.addEventListener('popstate', () => render(true));
window.addEventListener('scroll', () => document.getElementById('top').classList.toggle('s', scrollY > 10), { passive: true });
render(false);
}
