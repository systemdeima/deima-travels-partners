{
const D = window.DT;
const LANGS = ['en', 'ko', 'ja', 'da', 'he'];
const IX = { en: 0, ko: 1, ja: 2, da: 3, he: 4 };
const LNAME = { en: ['EN', 'English'], ko: ['KO', '한국어'], ja: ['JA', '日本語'], da: ['DA', 'Dansk'], he: ['HE', 'עברית'] };

/* Interface text: [English, Korean, Japanese] */
const S = {
  home: ['Home', '홈', 'ホーム'], tours: ['Tours', '투어 상품', 'ツアー'], compare: ['Compare', '투어 비교', 'ツアー比較'],
  services: ['Services', '서비스', 'サービス'], licences: ['Licences', '인가', '認可'], travelNav: ['Getting there', '가는 방법', 'アクセス'], how: ['How it works', '진행 절차', 'ご利用の流れ'], 
  heroEy: ['B2B · for travel agencies & tour operators', 'B2B · 해외 여행사와 투어 운영사 전용', 'B2B · 海外の旅行会社・ツアーオペレーターの皆さまへ'],
  heroA: ['Your ground partner in', '스리랑카 현지,', 'スリランカの'],
  heroB: ['Sri Lanka', '믿을 수 있는 지상 파트너', '現地パートナーとして。'],
  heroLead: ['You sell the trip. We run every kilometre on the island: hotels, private chauffeur transport, sightseeing and experiences, from one partner desk in Colombo.', '상품 판매는 귀사가, 섬 안의 모든 일정은 저희가. 호텔, 전용 차량과 기사, 관광과 체험까지 콜롬보의 파트너 데스크 한 곳에서 책임집니다.', '販売は御社、島内のすべての手配は私たちに。ホテル、専用車とドライバー、観光・体験まで、コロンボのパートナーデスクが一括で対応します。'],
  heroH: ['One island.<br><em>One desk.</em><br>Every detail on the ground.', '스리랑카 전역,<br><em>하나의 데스크</em>가<br>책임집니다', 'スリランカ全土を、<br><em>ひとつのデスク</em>で<br>お引き受けします'],
  heroLead2: ['You sell the trip. We run every kilometre on the island: hotels, private chauffeur transport, sightseeing and experiences.', '상품 판매는 귀사가, 섬 안의 모든 일정은 저희가. 호텔, 전용 차량과 기사, 관광과 체험까지 맡습니다.', '販売は御社、島内のすべての手配は私たちに。ホテル、専用車とドライバー、観光・体験までお任せください。'],
  facts: [
    ['CAA', ['Licensed · B-209', '면허 · B-209', '免許 · B-209', 'Licenseret · B-209', 'בעלי רישיון · B-209']],
    ['{n}', ['Ready-to-sell itineraries', '판매용 일정', '販売できる行程']],
    ['24/7', ['Desk while guests travel', '여행 중 현장 지원', '旅行中の現地サポート']],
    ['KO · JA', ['Specialist guides', '전문 가이드', '専門ガイド']]
  ],
  nowRoute: ['Route on screen', '지금 보는 루트', '表示中のルート'],
  heroDrag: ['3D · drag to turn', '3D · 드래그해서 돌려 보기', '3D · ドラッグで回転'],
  intro: ['Published rates for every tour. Quick confirmations. A desk in Colombo that stays with your guests until they fly home.', '모든 투어의 요금은 공개하고, 확정은 빠르게. 귀사의 고객이 출국할 때까지 콜롬보 데스크가 곁을 지킵니다.', 'すべてのツアー料金を公開し、確定はスピーディーに。お客様が出国されるまで、コロンボのデスクが寄り添います。'],
  introHi: [['Published rates', 'stays with your guests'], ['요금은 공개', '곁을 지킵니다'], ['料金を公開', '寄り添います']],
  tabSig: ['Signature', '대표 일정', '代表ツアー'], tabReq: ['Price on request', '요금 문의', '料金お問い合わせ'], tabAb: ['Outbound', '해외 여행', '海外旅行'],
  allTours: ['tours in all', '개 일정', 'ツアー'],
  swipe: ['Swipe for more', '옆으로 넘겨 더 보기', 'スワイプで他のツアー'],
  doEy: ['What we handle', '저희가 맡는 일', '私たちが担うこと'],
  doH: ['One desk for the whole trip', '여행 전체를 하나의 데스크에서', '旅のすべてを、ひとつの窓口で'],
  chips: [['Airport welcome', '공항 영접', '空港お出迎え'], ['Private vehicle', '전용 차량', '専用車'], ['Hotel confirmation', '호텔 확정', 'ホテル確定'], ['On-trip support', '현장 대응', '現地対応']],
  t247: ['Any hour of the trip', '여행 중 언제든지', '旅行中いつでも'], t247p: ['The Colombo desk answers your guests and your team around the clock.', '콜롬보 데스크가 고객과 귀사 담당자의 연락을 24시간 받습니다.', 'コロンボのデスクが、お客様と御社のご担当者からのご連絡を24時間お受けします。'],
  mdMore: ['Open the library', '자료실 열기', 'ライブラリを開く'],
  cmpOpen: ['Open the comparison table', '전체 투어 비교표 열기', 'ツアー比較表を開く'],
  bldBtn: ['Build a custom trip', '맞춤 일정 만들기', 'オーダーメイド旅程を作る', 'Byg en skræddersyet rejse', 'בניית טיול בהתאמה אישית'],
  bldEy: ['Trip builder', '일정 빌더', '旅程ビルダー', 'Rejsebygger', 'בונה מסלולים'],
  bldH: ['Not quite the right tour? Build your own route.', '딱 맞는 투어가 없나요? 직접 경로를 만드세요.', 'ぴったりのツアーがなければ、ルートを自分で作れます。', 'Passer ingen af rejserne helt? Byg jeres egen rute.', 'אין טיול שמתאים בדיוק? בנו מסלול משלכם.'],
  bldP: ['Pick dates, group size and interests, place stops on the map of Sri Lanka and send the plan to the partner desk. You get a priced quotation, usually within one working day.', '날짜, 인원, 관심사를 고르고 스리랑카 지도에 방문지를 놓은 뒤 파트너 데스크로 보내세요. 보통 영업일 기준 하루 안에 요금이 포함된 견적을 받습니다.', '日程、人数、関心を選び、スリランカの地図に訪問先を置いてパートナーデスクに送るだけ。通常1営業日以内に料金入りのお見積もりをお送りします。', 'Vælg datoer, gruppestørrelse og interesser, sæt stop på kortet over Sri Lanka, og send planen til partnerkontoret. I får et tilbud med priser, som regel inden for én arbejdsdag.', 'בחרו תאריכים, גודל קבוצה ותחומי עניין, סמנו עצירות על מפת סרי לנקה ושלחו את התוכנית לדלפק השותפים. תקבלו הצעת מחיר, בדרך כלל תוך יום עבודה אחד.'],
  bldPts: [['6 easy steps', '쉬운 6단계', 'かんたん6ステップ', '6 lette trin', '6 שלבים פשוטים'], ['21 places on the map', '지도 위 21곳', '地図上の21か所', '21 steder på kortet', '21 מקומות במפה'], ['Saved on your device', '기기에 자동 저장', '端末に自動保存', 'Gemmes på jeres enhed', 'נשמר במכשיר שלכם']],
  bldTour: ['Change this route in the trip builder', '일정 빌더에서 이 경로 바꾸기', '旅程ビルダーでこのルートを変更', 'Ret ruten i rejsebyggeren', 'שינוי המסלול בבונה המסלולים'],
  gtFrom: ['per person · 6 golfers sharing · executive vehicle', '1인 · 골퍼 6명 2인 1실 · 이그제큐티브 차량', '1名 · ゴルファー6名（2名1室）· エグゼクティブ車両', 'pr. person · 6 golfspillere i delt værelse · executive-bil', 'לאדם · 6 שחקני גולף בחדר משותף · רכב מנהלים'],
  gtPax: ['Golfers', '골퍼', 'ゴルファー', 'Golfspillere', 'שחקני גולף'],
  gtExe: ['Executive', '이그제큐티브', 'エグゼクティブ', 'Executive', 'מנהלים'],
  gtExeV: ['Toyota Prius / KDH high-roof van', '토요타 프리우스 / KDH 하이루프 밴', 'トヨタ・プリウス／KDHハイルーフバン', 'Toyota Prius / KDH-varevogn med højt tag', 'טויוטה פריוס / ואן KDH גבוה'],
  gtLux: ['Luxury fleet', '럭셔리 차량', 'ラグジュアリー車両', 'Luksusbil', 'רכב יוקרה'],
  gtLuxV: ['Mercedes E-Class / Toyota Alphard / luxury SUV', '메르세데스 E클래스 / 토요타 알파드 / 럭셔리 SUV', 'メルセデスEクラス／トヨタ・アルファード／高級SUV', 'Mercedes E-klasse / Toyota Alphard / luksus-SUV', 'מרצדס E / טויוטה אלפרד / רכב שטח יוקרתי'],
  gtSgl: ['Single room supplement', '싱글룸 추가 요금', 'シングルルーム追加料金', 'Tillæg for enkeltværelse', 'תוספת לחדר יחיד'],
  gtUp: ['Luxury vehicle upgrade · per vehicle, 7 days', '럭셔리 차량 업그레이드 · 차량당 7일', 'ラグジュアリー車両へのアップグレード · 1台あたり7日間', 'Opgradering til luksusbil · pr. køretøj, 7 dage', 'שדרוג לרכב יוקרה · לרכב, 7 ימים'],
  gtCap: ['golfers', '명', '名', 'golfspillere', 'שחקנים'],
  gtNote: ['USD per person sharing a double or twin room: 5-star hotels with breakfast, 3 rounds of 18-hole green fees, private chauffeur-guide and taxes. Korean guide USD 150 per day. Peak dates (20 Dec – 10 Jan, Kandy Esala Perahera) may carry a surcharge.', '더블/트윈 2인 1실 기준 1인 USD 요금: 5성급 호텔 조식, 18홀 그린피 3라운드, 전용 기사 겸 가이드, 세금 포함. 한국어 가이드는 1일 USD 150. 성수기(12월 20일~1월 10일, 캔디 에살라 페라헤라)에는 할증이 있을 수 있습니다.', 'ダブル／ツイン2名1室の1名あたりUSD料金：5つ星ホテル（朝食付き）、18ホールのグリーンフィー3ラウンド、専属ドライバーガイド、税金込み。韓国語ガイドは1日USD 150。繁忙期（12月20日〜1月10日、キャンディのエサラ・ペラヘラ）は割増の場合があります。', 'USD pr. person i delt dobbelt- eller tomandsværelse: 5-stjernede hoteller med morgenmad, 3 runder greenfee på 18 huller, privat chauffør-guide og skatter. Koreansk guide USD 150 pr. dag. I højsæsonen (20. dec. – 10. jan., Kandy Esala Perahera) kan der komme tillæg.', 'USD לאדם בחדר זוגי משותף: מלונות 5 כוכבים עם ארוחת בוקר, 3 סבבי גולף של 18 גומות, נהג-מדריך פרטי ומיסים. מדריך דובר קוריאנית USD 150 ליום. בעונת השיא (20 בדצמבר – 10 בינואר, אסלה פרהרה בקנדי) ייתכן תוספת.'],
  seeTours: ['See all tours', '전체 투어 보기', 'すべてのツアーを見る'],
  prev: ['Previous', '이전', '前へ'], next: ['Next', '다음', '次へ'],
  trust: [
    [['CAA licensed', '민간항공청 면허', '民間航空局 免許'], ['Air transport licence B-209', '항공 운송 면허 B-209', '航空運送事業免許 B-209']],
    [['Partner rates', '파트너 요금', 'パートナー料金'], ['Group and series terms', '그룹·시리즈 조건 협의', '団体・シリーズ条件をご相談']],
    [['Airport welcome', '공항 환영 서비스', '空港でのお出迎え'], ['Garlands and meet-and-assist', '화환 환영과 수속 지원', '花輪のお出迎えとサポート']],
    [['24/7 support', '24시간 지원', '24時間サポート'], ['While your guests travel', '여행 중 언제든지', 'ご旅行中いつでも']],
    [['Korean & Japanese guides', '한국어 · 일본어 가이드', '韓国語・日本語ガイド'], ['Korean from USD 150 / day', '한국어 1일 USD 150', '韓国語 1日USD 150']]
  ],
  toursEy: ['Signature tours · 7 days / 6 nights · published rates', '시그니처 투어 · 7일 / 6박 · 공시 요금', 'シグネチャーツアー · 7日間 / 6泊 · 公示料金'],
  toursA: ['Ready-to-sell', '바로 판매할 수 있는', 'すぐに販売できる'], toursB: ['itineraries', '일정', '行程'],
  toursLead: ['Every tour starts and ends in Colombo and runs in a private air-conditioned vehicle with an English-speaking chauffeur. All can be shortened, extended or upgraded.', '모든 일정은 콜롬보에서 시작하고 끝나며, 영어 가능 기사와 전용 에어컨 차량으로 진행됩니다. 단축·연장·업그레이드가 가능합니다.', 'すべてコロンボ発着、英語を話すドライバーと専用エアコン車で巡ります。短縮・延泊・アップグレードも承ります。'],
  dur: ['7D / 6N', '7일 / 6박', '7日間 / 6泊'], from: ['From', '1인', 'お一人様'], pp: ['per person', '부터', 'から'],
  bestFor: ['Best for', '추천', 'おすすめ'],
  cmpEy: ['At a glance', '한눈에 보기', 'ひと目でわかる'], cmpH: ['Compare all tours', '전체 투어 비교', 'すべてのツアーを比較'], cmpBtn: ['Compare tours', '투어 비교하기', 'ツアーを比較'],
  cTour: ['Tour', '투어', 'ツアー'], cStops: ['Overnight stops', '숙박지', '宿泊地'], cMom: ['Highlights', '하이라이트', 'ハイライト'],
  cPace: ['Pace', '일정 강도', 'ペース'], cMeals: ['Meals', '식사', '食事'], cPrice: ['Per person', '1인 요금', 'お一人様'],
  cmpNote: ['USD per person for 2 travellers sharing a twin room in 4-star hotels, including private vehicle and sightseeing, outside 20 Dec – 10 Jan. Larger groups pay less per person; each tour page shows the full price table. Ayurveda is a full-board package rate.', '4성급 호텔 2인 1실, 2인 여행 기준 1인 요금(USD)이며 전용 차량과 관광 패키지가 포함됩니다. 12월 20일~1월 10일은 제외입니다. 인원이 많을수록 1인 요금이 낮아지며, 각 투어 페이지에서 전체 요금표를 볼 수 있습니다. 아유르베다는 전 식사 포함 패키지 요금입니다.', '4つ星ホテル2名1室、2名旅行時のお一人様料金（USD）で、専用車と観光パッケージを含みます。12月20日〜1月10日は対象外です。人数が多いほどお一人様の料金は下がります。各ツアーページで料金表をご覧いただけます。アーユルヴェーダは3食付きのパッケージ料金です。'],
  svcEy: ['Beyond the packages', '패키지 그 이상', 'パッケージ以外にも'], svcA: ['One desk for', '하나의 데스크에서', 'ひとつの窓口で'], svcB: ['everything else', '모든 것을', 'すべてを'],
  svc: [
    [['Ground handling', '지상 수배', '地上手配'], ['Airport meet-and-greet, hotels from heritage bungalows to beach resorts, and private chauffeurs for any group size.', '공항 영접, 헤리티지 방갈로부터 해변 리조트까지 호텔, 인원에 맞춘 전용 기사 차량.', '空港でのお出迎え、歴史あるバンガローからビーチリゾートまでのホテル、人数に合わせた専用車。']],
    [['Groups, MICE & events', '그룹 · MICE · 이벤트', '団体・MICE・イベント'], ['Incentive trips, conferences and destination weddings, planned end to end on the island.', '인센티브 여행, 컨퍼런스, 데스티네이션 웨딩을 처음부터 끝까지 기획합니다.', '報奨旅行、会議、海外ウェディングを島内で一貫して手配します。']],
    [['Korean & Japanese guides', '한국어 · 일본어 가이드', '韓国語・日本語ガイド'], ['Professional Korean- and Japanese-speaking guides can join any tour or custom itinerary. Korean guides are USD 150 per day; Japanese guide rates on request.', '전문 한국어·일본어 가이드가 모든 투어와 맞춤 일정에 동행합니다. 한국어 가이드는 1일 USD 150, 일본어 가이드 요금은 별도 문의입니다.', 'プロの韓国語・日本語ガイドが、どのツアーやオーダーメイドの行程にも同行します。韓国語ガイドは1日150米ドル、日本語ガイドの料金はお問い合わせください。']],
    [['Flights, visas & add-ons', '항공 · 비자 · 추가 일정', '航空券・ビザ・追加プラン'], ['Air ticketing, Sri Lanka visa guidance and a Maldives extension for any tour.', '항공권 발권, 스리랑카 비자 안내, 모든 투어에 몰디브 연장 가능.', '航空券の発券、スリランカのビザ案内、どのツアーにもモルディブ延泊を追加可能。', 'Flybilletter, vejledning om visum til Sri Lanka og en Maldiverne-forlængelse til enhver rejse.', 'כרטוס טיסות, הכוונה לגבי ויזה לסרי לנקה והרחבה למלדיביים לכל טיול.']]
  ],
  fAbout: ['Inbound tours and ground handling across Sri Lanka. A Deima Group company.', '스리랑카 전역의 인바운드 투어와 지상 수배. Deima Group 계열사.', 'スリランカ全土のインバウンドツアーと地上手配。Deima Groupの一員です。'],
  fLic: ['Licences', '인가', '認可'], fLic2: ['CAA Air Transport Licence B-209', '민간항공청 항공 운송 면허 B-209', '民間航空局 航空運送事業免許 B-209'], fLic3: ['Company No. PV 00215901', '회사 번호 PV 00215901', '会社番号 PV 00215901'],
  kgEy: ['For Korean and Japanese groups', '한국·일본 단체 고객을 위해', '韓国・日本からのお客さまに'],
  kgH: ['Korean & Japanese guides', '한국어 · 일본어 전문 가이드', '韓国語・日本語の専門ガイド'],
  kgP: ['Add a professional Korean- or Japanese-speaking guide to any of our tours, or to a custom itinerary, so your guests hear Sri Lanka’s history, food and culture in their own language.', '모든 투어 또는 맞춤 일정에 한국어 또는 일본어 전문 가이드를 추가할 수 있습니다. 고객이 스리랑카의 역사와 음식, 문화를 모국어로 들을 수 있습니다.', 'すべてのツアーやオーダーメイドの行程に、プロの韓国語または日本語ガイドを追加できます。スリランカの歴史や食、文化をお客さまの母国語でご案内します。'],
  kgJp: ['Japanese-speaking guide', '일본어 가이드', '日本語ガイド'], kgOnReq: ['Rate on request', '요금 별도 문의', '料金はお問い合わせ'], kgKo: ['Korean-speaking guide', '한국어 가이드', '韓国語ガイド'],
  kgFee: ['per day', '1일 기준', '1日あたり'], kgPer: ['/ day', '/ 1일', '/ 1日'],
  kgShort: ['Professional Korean guide', '한국어 전문 가이드', '韓国語専門ガイド'],
  kgAdd: ['Optional add-on', '선택 추가', 'オプション'],
  kgTour: ['Add a professional Korean-speaking guide to this tour.', '이 투어에 한국어 전문 가이드를 추가할 수 있습니다.', 'このツアーにプロの韓国語ガイドを追加できます。'],
  kgTourJp: ['Japanese-speaking guides are also available: rate on request.', '일본어 가이드도 가능합니다. 요금은 별도 문의해 주세요.', '日本語ガイドも手配できます。料金はお問い合わせください。'],
  licEy: ['Our credentials', '인가 현황', '認可・登録'], licH: ['Licensed and registered', '정식 인가 및 등록', '正式な認可と登録'],
  licView: ['View certificate', '증명서 보기', '証明書を見る'], close: ['Close', '닫기', '閉じる'], holder: ['Holder', '명의', '名義'],
  trvEy: ['For Korean and Japanese travellers', '한국·일본 여행객을 위한 안내', '韓国・日本からの旅行者へ'], trvH: ['Getting to Sri Lanka', '스리랑카 가는 방법', 'スリランカへのアクセス'],
  trv: [
    [['Free tourist visa (ETA)', '무료 관광 비자 (ETA)', '無料の観光ビザ（ETA）'], ['Since 25 May 2026, citizens of South Korea and Japan get a free tourist visa through Sri Lanka’s online ETA system. Apply before travelling. It is valid for 30 days with double entry and can be extended for a fee.', '2026년 5월 25일부터 한국과 일본 국민은 스리랑카 온라인 ETA 시스템으로 무료 관광 비자를 받을 수 있습니다. 출발 전에 신청해야 하며, 30일간 유효하고 2회 입국이 가능합니다. 유료로 연장할 수 있습니다.', '2026年5月25日から、韓国・日本国籍の方はスリランカのオンラインETAで無料の観光ビザを取得できます。渡航前に申請が必要で、有効期間は30日、2回入国が可能。有料で延長できます。'], 'eta.gov.lk'],
    [['From Seoul', '서울 출발', 'ソウルから'], ['Non-stop from Incheon (ICN) to Colombo (CMB) on SriLankan Airlines, also sold as a Korean Air codeshare. About 8 h 40 min, a few flights a week.', '스리랑카항공의 인천(ICN)–콜롬보(CMB) 직항으로, 대한항공 공동운항편으로도 판매됩니다. 약 8시간 40분, 주 몇 회 운항합니다.', 'スリランカ航空の仁川（ICN）〜コロンボ（CMB）直行便。大韓航空のコードシェア便としても販売されています。所要約8時間40分、週数便。'], 'ICN → CMB'],
    [['From Tokyo', '도쿄 출발', '東京から'], ['Non-stop from Narita (NRT) to Colombo (CMB) on SriLankan Airlines. About 9 h 15 min, around four flights a week.', '스리랑카항공의 나리타(NRT)–콜롬보(CMB) 직항. 약 9시간 15분, 주 4회 안팎 운항합니다.', 'スリランカ航空の成田（NRT）〜コロンボ（CMB）直行便。所要約9時間15分、週4便程度。'], 'NRT → CMB']
  ],
  trvNote: ['Flight schedules change by season; check current timetables with the airline.', '운항 일정은 시즌별로 바뀌니 항공사에서 최신 시간표를 확인하세요.', '運航スケジュールは季節により変わります。最新の時刻表は航空会社でご確認ください。'],
  calH: ['Price estimate', '요금 계산', '料金シミュレーション'], calPax: ['Travellers', '인원', '人数'], calGuide: ['Korean guide days', '한국어 가이드 일수', '韓国語ガイド日数'],
  h4: ['4-star', '4성급', '4つ星'], h5: ['5-star', '5성급', '5つ星'],
  rateFrom: ['per person · 2 travellers · 4-star hotels', '1인 요금 · 2인 여행 · 4성급 호텔', 'お一人様 · 2名旅行 · 4つ星ホテル'],
  rbHotel: ['Hotels (per person, sharing a twin room)', '호텔 (2인 1실, 1인당)', 'ホテル（2名1室、お一人様）'],
  rbSight: ['Sightseeing & entrance package', '관광·입장료 패키지', '観光・入場料パッケージ'], rbPP: ['per person', '1인당', 'お一人様'],
  rbTrans: ['Private vehicle & chauffeur, whole trip (per vehicle)', '전용 차량 + 기사, 전 일정 (차량당)', '専用車＋ドライバー、全行程（1台あたり）'],
  paxU: ['travellers', '명', '名'], busRow: ['11+ travellers, coach', '11명 이상, 버스', '11名以上、バス'], busFrom: ['from USD {b} per person', '1인 USD {b}부터', 'お一人様USD {b}から'],
  peak: ['Not valid 20 Dec – 10 Jan. Rates may change with government, hotel or fuel costs and currency movements.', '12월 20일~1월 10일에는 적용되지 않습니다. 정부·호텔 정책, 유류비, 환율에 따라 변동될 수 있습니다.', '12月20日〜1月10日は対象外です。政府・ホテルの方針、燃料費、為替により変動する場合があります。'],
  calHotel: ['Hotels', '호텔 등급', 'ホテルのランク'], calHot: ['Hotels', '호텔', 'ホテル'], calSight: ['Sightseeing', '관광·입장료', '観光・入場料'], calVeh: ['Private vehicle', '전용 차량', '専用車'],
  grpH: ['Price per person by group size', '인원별 1인 요금', '人数別のお一人様料金'], grpPax: ['Travellers', '인원', '人数'],
  grpNote: ['USD per person sharing twin rooms: hotels, private vehicle and sightseeing package. Over 10 travellers, ask for a coach quote. Not valid 20 Dec – 10 Jan.', '2인 1실 기준 1인 요금(USD)으로 호텔, 전용 차량, 관광 패키지를 포함합니다. 11명 이상은 버스 견적을 문의해 주세요. 12월 20일~1월 10일 제외.', '2名1室利用時のお一人様料金（USD）で、ホテル、専用車、観光パッケージを含みます。11名以上はバスのお見積もりをご依頼ください。12月20日〜1月10日は対象外。'],
  tipsH: ['Good to know', '여행 전 안내', 'ご出発前に'],
  qH: ['Request this quote', '이 견적 요청하기', 'この見積もりを依頼'], qAg: ['Agency name', '여행사명', '旅行会社名'], qMail: ['Your email', '이메일', 'メールアドレス'], qDate: ['Arrival date', '도착일', '到着日'],
  qNotes: ['Notes (room types, children, flights…)', '메모 (객실 구성, 아동, 항공편 등)', 'メモ（部屋構成、お子さま、フライトなど）'], qSend: ['Prepare request', '요청서 만들기', '依頼内容を作成'],
  qDoneP: ['Open it in your email app, or copy it and send it to inboundtravel@deimagroup.com. The partner desk confirms availability and the final price.', '이메일 앱에서 열거나 복사해서 inboundtravel@deimagroup.com 으로 보내주세요. 파트너 데스크가 예약 가능 여부와 최종 요금을 확인해 드립니다.', 'メールアプリで開くか、コピーして inboundtravel@deimagroup.com へお送りください。パートナーデスクが空き状況と最終料金をご連絡します。'],
  subjQ: ['Quote request', '견적 요청', '見積もり依頼'],
  prH: ['Print or save as PDF', '인쇄 또는 PDF 저장', '印刷・PDF保存'], wlL: ['White-label for your customers', '고객용 화이트라벨', 'お客さま向け（ホワイトラベル）'],
  wlP: ['Hides Deima’s contacts and all net prices, and shows your agency’s name instead.', 'Deima 연락처와 모든 넷 요금을 숨기고 귀사 이름을 표시합니다.', 'Deimaの連絡先とネット料金をすべて非表示にし、御社名を表示します。'],
  wlN: ['Your agency name', '귀사 이름', '御社名'],
  mdNav: ['Photos', '사진 자료', '写真素材'], mdEy: ['Image library', '이미지 자료실', '画像ライブラリ'],
  mdH: ['Photos to promote our tours', '투어 홍보용 사진', 'ツアー販促用の写真'],
  mdLead: ['Download photos for each package to use in your brochures, websites and social posts about Deima tours. Pick a tour, then download one photo or the whole set.', '각 패키지의 사진을 내려받아 Deima 투어를 소개하는 브로셔, 웹사이트, SNS 게시물에 사용하세요. 투어를 고른 뒤 사진을 하나씩 또는 한 번에 모두 내려받을 수 있습니다.', '各パッケージの写真をダウンロードして、Deimaツアーを紹介するパンフレット、ウェブサイト、SNS投稿にご利用ください。ツアーを選び、1枚ずつ、またはまとめてダウンロードできます。'],
  mdAll: ['Download all', '전체 다운로드', 'すべてダウンロード'], mdPhotos: ['photos', '장', '枚'], mdOne: ['Download', '다운로드', 'ダウンロード'],
  mdNote: ['Photos up to 1600 px, JPG. Please use them only to promote Deima Travels tours.', '최대 1600px JPG 사진입니다. Deima Travels 투어 홍보 목적으로만 사용해 주세요.', '最大1600pxのJPG写真です。Deima Travelsのツアーの販促にのみご利用ください。'],
  mdTourH: ['Photos for promotion', '홍보용 사진', '販促用の写真'], mdSeeAll: ['See all {n} photos and download', '사진 {n}장 모두 보기·다운로드', '写真{n}枚をすべて見る・ダウンロード'],
  viewTour: ['View the tour', '투어 보기', 'ツアーを見る'],
  mdPhoto: ['Photo', '사진', '写真'],
  mdStock: ['Free stock photos from Unsplash and Pexels: free for commercial use. Credit to the photographer is appreciated.', 'Unsplash·Pexels 무료 스톡 사진입니다. 상업적 사용이 무료이며, 사진작가 표기를 권장합니다.', 'Unsplash・Pexelsの無料ストック写真です。商用利用も無料で、撮影者のクレジット表記を推奨します。'],
  mdView: ['View photo', '사진 보기', '写真を見る'],
  pkEy: ['For your marketing', '마케팅 자료', '販促素材'], pkH: ['Photos to sell our tours', '투어 판매용 사진', 'ツアー販売用の写真'],
  pkP: ['{n} photos sorted by package, ready for your brochures, website and social media. Download one by one or a whole package at once.', '패키지별로 정리한 사진 {n}장을 브로셔, 웹사이트, SNS에 바로 쓸 수 있습니다. 한 장씩 또는 패키지별로 한 번에 내려받으세요.', 'パッケージ別に整理した写真{n}枚を、パンフレット、ウェブサイト、SNSにすぐ使えます。1枚ずつ、またはパッケージごとにまとめてダウンロードできます。'],
  pkBtn: ['Open the photo library', '사진 자료실 열기', '写真ライブラリを開く'],
  moreEy: ['More itineraries · 5 to 8 days', '추가 일정 · 5~8일', 'その他の行程 · 5〜8日間'], moreH: ['Price on request', '요금 문의 상품', '料金はお問い合わせ'],
  moreLead: ['Quoted for your dates, group size and hotels. The golf tour is a sample programme: exact rates will be confirmed soon.', '날짜, 인원, 호텔에 맞춰 견적을 드립니다. 골프 투어는 샘플 일정이며 정확한 요금은 곧 확정됩니다.', '日程、人数、ホテルに合わせてお見積もりします。ゴルフツアーはサンプル行程で、正確な料金は近日確定します。'],
  onReq: ['Price on request', '요금 문의', '料金はお問い合わせ'], smpTag: ['Sample itinerary', '샘플 일정', 'サンプル行程'],
  smpNote: ['This is a sample programme. Exact rates will be confirmed soon; ask the partner desk for a quote meanwhile.', '샘플 일정입니다. 정확한 요금은 곧 확정되며, 그 전에는 파트너 데스크에 견적을 요청해 주세요.', 'こちらはサンプル行程です。正確な料金は近日確定します。それまではパートナーデスクにお見積もりをご依頼ください。'],
  onReqP: ['Rates depend on your dates, group size and hotels. The partner desk sends a quotation for your group.', '요금은 날짜, 인원, 호텔에 따라 달라집니다. 파트너 데스크가 단체에 맞는 견적서를 보내드립니다.', '料金は日程、人数、ホテルによって変わります。パートナーデスクが団体に合わせたお見積もりをお送りします。'],
  askQ: ['Ask for a quote', '견적 요청하기', '見積もりを依頼'],
  hNoteOwn: ['Suggested hotels. Final hotels, room types and meal plans are set in your quotation.', '추천 호텔입니다. 최종 호텔, 객실, 식사 조건은 견적서에서 정해집니다.', '推奨ホテルです。最終的なホテル、客室、食事条件はお見積もりで決まります。'],
  hHotelS: ['Suggested hotel', '추천 호텔', '推奨ホテル'],
  stkTag: ['Stock photo', '스톡 사진', 'ストック写真'],
  stkNote: ['Free stock photos (Unsplash / Pexels) for promotion.', '홍보용 무료 스톡 사진입니다(Unsplash / Pexels).', '販促用の無料ストック写真です（Unsplash / Pexels）。'],
  stkGolf: ['Stock photos from Unsplash and Pexels. They show golf in general, not the actual courses in this programme.', 'Unsplash·Pexels의 스톡 사진입니다. 이 일정의 실제 골프장이 아닌 일반 골프 이미지입니다.', 'Unsplash・Pexelsのストック写真です。本プログラムの実際のゴルフ場ではなく、一般的なゴルフのイメージです。'],
  abEy: ['Holidays from Sri Lanka · flights from Colombo', '스리랑카 출발 해외여행 · 콜롬보 출발 항공', 'スリランカ発の海外旅行 · コロンボ発の航空便'],
  abH: ['Outbound holidays', '해외 여행 상품', '海外旅行商品'],
  abLead: ['Deima’s holidays for travellers leaving from Sri Lanka, with flights from Colombo (CMB).', '스리랑카에서 출발하는 여행객을 위한 Deima의 해외여행 상품으로, 콜롬보(CMB) 출발 항공이 포함됩니다.', 'スリランカから出発する旅行者向けのDeimaの海外旅行商品で、コロンボ（CMB）発の航空便付きです。'],
  fStartAb: ['Colombo (CMB) return flights', '콜롬보(CMB) 왕복 항공', 'コロンボ（CMB）往復便'],
  calTour: ['Tour', '투어', 'ツアー'], calGd: ['Korean guide', '한국어 가이드', '韓国語ガイド'], calTotal: ['Estimated total', '예상 합계', '合計（目安）'], calPP: ['Per person', '1인당', 'お一人様あたり'],
  calNote: ['Estimate from Deima’s published rates, sharing twin rooms. Single rooms, children and 20 Dec – 10 Jan are priced separately. Over 10 travellers, the coach is estimated at USD {b} per person.', 'Deima 공시 요금(2인 1실) 기준 예상 금액입니다. 1인실, 아동, 12월 20일~1월 10일은 별도 요금입니다. 11명 이상은 버스 요금을 1인 USD {b}로 계산했습니다.', 'Deimaの公示料金（2名1室）に基づく目安です。1名1室、お子さま、12月20日〜1月10日は別料金です。11名以上はバス料金をお一人様USD {b}で計算しています。'],
  none: ['None', '없음', 'なし'], daysU: ['days', '일', '日'], fewer: ['Fewer', '줄이기', '減らす'], more: ['More', '늘리기', '増やす'],
  routeNote: ['Straight lines between overnight stops, not road routes.', '숙박지를 직선으로 연결한 그림이며 실제 도로 경로가 아닙니다.', '宿泊地を直線で結んだ図で、実際の道路ルートではありません。'],
  mapAlt: ['Map of Sri Lanka showing this tour’s overnight stops', '이 투어의 숙박지를 표시한 스리랑카 지도', 'このツアーの宿泊地を示したスリランカの地図'],
  print: ['Print or save as PDF', '인쇄 / PDF 저장', '印刷・PDF保存'],
  qrH: ['Share this tour', '이 투어 공유하기', 'このツアーを共有'],
  qrP: ['Scan to open this tour page in English.', '스캔하면 이 투어 페이지가 한국어로 열립니다.', 'スキャンするとこのツアーページが日本語で開きます。'],
  qrHome: ['Scan to open this site in English', '스캔하여 한국어 사이트 열기', 'スキャンで日本語サイトを開く'],
  qrDl: ['Download QR code', 'QR 코드 다운로드', 'QRコードをダウンロード'],
  ctEy: ['Inbound partner desk', '인바운드 파트너 데스크', 'インバウンド パートナーデスク'],
  ctA: ['Talk to', '스리랑카 투어 문의는', 'スリランカのご相談は'], ctB: ['our team', '저희 팀에게', '私たちのチームへ'],
  ctLead: ['For rates, group quotes, Korean and Japanese guides and custom itineraries, contact the partner desk in Colombo.', '요금, 단체 견적, 한국어·일본어 가이드, 맞춤 일정은 콜롬보의 파트너 데스크로 문의해 주세요.', '料金、団体のお見積もり、韓国語・日本語ガイド、オーダーメイドの行程は、コロンボのパートナーデスクへお問い合わせください。'],
  ctMail: ['Email', '이메일', 'メール'], ctPhone: ['Phone', '전화', '電話'], ctAddr: ['Office', '사무소', 'オフィス'],
  ctAddrV: ['No. 483 1/1 Galle Road, Colombo 03, Sri Lanka', 'No. 483 1/1 Galle Road, Colombo 03, Sri Lanka (스리랑카 콜롬보)', 'No. 483 1/1 Galle Road, Colombo 03, Sri Lanka（スリランカ・コロンボ）'],
  ctNav: ['Contact', '문의', 'お問い合わせ'],
  galEy: ['Guest spotlight', '고객 스포트라이트', 'ゲストの思い出'], galA: ['Trips we have', '저희가 함께한', '私たちが届けた'], galB: ['made happen', '여행의 순간', '旅の思い出'],
  galP: ['Real Deima guests from Korea, Japan and around the world. A new photo every few seconds.', '한국, 일본, 그리고 전 세계에서 온 실제 Deima 고객들입니다. 몇 초마다 새로운 사진이 나타납니다.', '韓国・日本をはじめ世界中から来た、実際のDeimaのお客さまです。数秒ごとに写真が切り替わります。'],
  galPause: ['Pause slideshow', '슬라이드 멈춤', 'スライドを一時停止'], galPlay: ['Play slideshow', '슬라이드 재생', 'スライドを再生'], galNav: ['Gallery', '갤러리', 'ギャラリー'],
  tmNav: ['Terms', '예약 약관', '取引条件'], tmEy: ['B2B trading terms & conditions', 'B2B 거래 약관', 'B2B取引規約'],
  tmTitle: ['Partner booking terms', '파트너 예약 약관', 'パートナー予約規約'],
  tmPay: ['Reservation & payment schedule', '예약 및 결제 일정', '予約・お支払いスケジュール'], tmCan: ['Cancellation & amendment policy', '취소 및 변경 규정', 'キャンセル・変更規定'], tmPart: ['Partnership & long-term cooperation', '파트너십 및 장기 협력 조건', 'パートナーシップ・長期協力に関する条件'],
  tmType: ['Booking type', '예약 유형', '予約の種類'], tmDep: ['Deposit', '선금', '前金'], tmSecond: ['Second payment', '2차 결제', '第2回'], tmBal: ['Balance', '잔금', '残金'],
  tmNotice: ['Notice before arrival', '도착 전 취소 시점', '到着前のキャンセル時期'], tmStd: ['Standard season', '일반 시즌', '通常シーズン'], tmPeak: ['Peak season (15 Dec – 15 Jan)', '성수기 (12/15~1/15)', 'ピークシーズン（12/15〜1/15）'],
  tmHomeEy: ['Booking terms', '예약 약관', '予約規約'], tmHomeA: ['Clear terms', '명확한', 'わかりやすい'], tmHomeB: ['for partners', '파트너 조건', '取引条件'],
  tmCards: [
    [['FIT · 2–9 guests', 'FIT · 2~9명', 'FIT · 2〜9名'], ['30% deposit, balance 21 days before arrival', '선금 30%, 잔금은 도착 21일 전', '前金30%、残金は到着21日前']],
    [['Groups · 10–20+', '단체 · 10~20명 이상', '団体 · 10〜20名以上'], ['25% + 25%, balance 50% 14 days before arrival', '25% + 25%, 잔금 50%는 도착 14일 전', '25% + 25%、残金50%は到着14日前']],
    [['Free cancellation', '무료 취소', '無料キャンセル'], ['31+ days before arrival in standard season', '일반 시즌 도착 31일 전까지', '通常シーズンは到着31日前まで']],
    [['Volume rebates', '볼륨 리베이트', 'ボリュームリベート'], ['2–4% for partners sending 100+ guests a year', '연 100명 이상 송객 시 2~4%', '年間100名以上の送客で2〜4%']]
  ],
  tmRead: ['Read the full terms', '전체 약관 보기', '規約の全文を見る'], tmTour: ['Booking & cancellation terms', '예약 및 취소 약관', '予約・キャンセル規約'],
  mcNav: ['MICE', 'MICE', 'MICE'], mcEy: ['MICE & corporate events', 'MICE · 기업 행사', 'MICE・企業イベント'],
  mcA: ['Meetings, incentives,', '회의, 인센티브,', '会議、インセンティブ、'], mcB: ['conferences & exhibitions', '컨퍼런스와 전시회', '国際会議・展示会'],
  mcLead: ['Deima is an inbound destination management company in Colombo. We plan and run corporate groups of 15 to 1,000+ guests across Sri Lanka, from the first proposal to the last airport transfer.', 'Deima는 콜롬보의 인바운드 DMC(현지 행사 운영사)입니다. 첫 제안서부터 마지막 공항 송영까지, 15명에서 1,000명 이상의 기업 단체를 스리랑카 전역에서 기획하고 운영합니다.', 'Deimaはコロンボのインバウンドの現地手配会社（DMC）です。最初の提案から最後の空港送迎まで、15名から1,000名以上の企業団体をスリランカ全土で企画・運営します。'],
  rfpBtn: ['Request a proposal', '제안서 요청', '提案を依頼する'], mcMore: ['Explore MICE & events', 'MICE · 기업 행사 보기', 'MICE・企業イベントを見る'],
  pillH: ['Four kinds of event', '네 가지 행사 유형', '4つのイベントの種類'], groupL: ['Group & stay', '인원 · 숙박', '人数・宿泊'], needL: ['What we arrange', '준비 사항', '手配内容'],
  stEy: ['From request to gala night', '요청부터 갈라 나이트까지', 'ご依頼からガラナイトまで'], stH: ['How a MICE project works', 'MICE 프로젝트 진행 방식', 'MICEプロジェクトの流れ'],
  whyH: ['Why Sri Lanka', '왜 스리랑카인가', 'なぜスリランカなのか'],
  venEy: ['Venue directory', '행사장 안내', '会場ガイド'], venH: ['Venues & destination hubs', '행사장 · 거점 지역', '会場・拠点エリア'], venLbl: ['Flagship venues & partner hotels', '대표 행사장 · 파트너 호텔', '主な会場・提携ホテル'],
  bestL: ['Best for', '추천 행사', 'おすすめ'], hiL: ['Signature highlight', '대표 경험', '見どころ'], filterL: ['Filter by region', '지역별 보기', '地域で絞り込む'],
  expH: ['Signature experiences', '대표 체험 프로그램', '特別な体験'], dmcH: ['Why Deima for MICE', 'MICE를 Deima와 함께하는 이유', 'MICEをDeimaに任せる理由'],
  rfpEy: ['Request for proposal', '제안 요청서(RFP)', '提案依頼書（RFP）'], rfpH: ['Tell us about your event', '행사에 대해 알려주세요', 'イベントについてお聞かせください'],
  rfpLead: ['Send the details below and the MICE desk replies with a custom proposal within 24–48 hours.', '아래 내용을 보내주시면 MICE 데스크가 24~48시간 이내에 맞춤 제안서를 보내드립니다.', '以下の内容をお送りいただくと、MICEデスクが24〜48時間以内にオーダーメイドの提案書をお送りします。'],
  fName: ['Contact person & title', '담당자 · 직함', 'ご担当者・役職'], fNamePh: ['e.g. Jane Kim, Senior Event Manager', '예: 김지은, 이벤트 매니저', '例：山田花子、イベントマネージャー'],
  fCo: ['Company / travel agency', '회사 / 여행사명', '会社 / 旅行会社名'], fMail: ['Corporate email', '회사 이메일', '会社のメールアドレス'], fPhone: ['WhatsApp / phone (with country code)', 'WhatsApp / 전화 (국가번호 포함)', 'WhatsApp / 電話（国番号付き）'],
  fMarket: ['Country / source market', '국가 / 송출 시장', '国 / 送客市場'], fCat: ['Event type', '행사 유형', 'イベントの種類'], fSize: ['Group size', '인원', '人数'],
  fArr: ['Arrival date', '도착일', '到着日'], fDep: ['Departure date', '출발일', '出発日'], fFlex: ['Dates are flexible', '날짜 조정 가능', '日程は調整可能'],
  fDest: ['Preferred destinations', '희망 지역', '希望エリア'], fHotel: ['Hotel category', '호텔 등급', 'ホテルのランク'], fRooms: ['Estimated rooms (twin / single)', '예상 객실 수 (트윈 / 싱글)', '予定客室数（ツイン / シングル）'],
  fMeet: ['Meeting / gala needs', '회의 · 갈라 요구 사항', '会議・ガラの要件'], fSvc: ['Special services', '특별 서비스', '特別サービス'], fBud: ['Budget per guest', '1인당 예산', '1人あたりの予算'],
  fNotes: ['Event brief / notes', '행사 개요 / 메모', 'イベント概要 / メモ'], fNotesPh: ['Goals, programme ideas, VIPs, dietary needs… If you have a brief file, attach it to the email.', '행사 목적, 프로그램 아이디어, VIP, 식이 요구 등. 브리프 파일이 있으면 이메일에 첨부해 주세요.', '目的、プログラム案、VIP、食事の制限など。資料があればメールに添付してください。'],
  fPick: ['Select', '선택', '選択'], fSend: ['Prepare my request', '요청서 만들기', '依頼内容を作成'], fReq: ['required', '필수', '必須'],
  rfpDoneH: ['Almost done: send it to Deima', '마지막 단계: Deima로 보내주세요', 'あと一歩：Deimaへお送りください'],
  rfpDoneP: ['Open it in your email app (attach your event brief if you have one), or copy it and send it to inboundtravel@deimagroup.com.', '이메일 앱에서 열거나(행사 브리프가 있으면 첨부), 복사해서 inboundtravel@deimagroup.com 으로 보내주세요.', 'メールアプリで開く（資料があれば添付）、またはコピーして inboundtravel@deimagroup.com へお送りください。'],
  mOpen: ['Open in email', '이메일로 열기', 'メールで開く'], mCopy: ['Copy text', '텍스트 복사', 'テキストをコピー'], mCopied: ['Copied', '복사됨', 'コピーしました'],
  mNeed: ['Please fill this in.', '입력해 주세요.', 'ご入力ください。'], mBad: ['Please enter a valid email.', '올바른 이메일을 입력해 주세요.', '正しいメールアドレスをご入力ください。'], mPickOne: ['Please choose at least one.', '하나 이상 선택해 주세요.', '1つ以上お選びください。'],
  subjM: ['MICE request for proposal', 'MICE 제안 요청', 'MICE提案依頼'],
  fTag: ['Your Journey, Our Expertise', 'Your Journey, Our Expertise', 'Your Journey, Our Expertise'],
  /* tour page */
  fDur: ['Duration', '기간', '期間'], fDurV: ['7 days / 6 nights', '7일 / 6박', '7日間 / 6泊'],
  fStart: ['Start / end', '출발 / 도착', '発着'], fStartV: ['Colombo airport (CMB)', '콜롬보 공항 (CMB)', 'コロンボ空港（CMB）'],
  fTrans: ['Transport', '이동', '移動'], fTransV: ['Private A/C car + chauffeur', '전용 에어컨 차량 + 기사', '専用エアコン車＋ドライバー'],
  fHi: ['Highlight', '특징', '特徴'],
  routeH: ['The route', '이동 경로', 'ルート'], daysH: ['Day by day', '일자별 일정', '日程'],
  day: ['DAY', 'DAY', 'DAY'], night: ['Overnight', '숙박', '宿泊'], depart: ['Departure day', '출국일', '出国日'],
  hotH: ['Hotels', '호텔', 'ホテル'], hDay: ['Night', '박', '泊目'], hLoc: ['Location', '지역', '地域'], hHotel: ['Hotel', '호텔', 'ホテル'], hRoom: ['Room', '객실', '客室'],
  hNote: ['Deluxe rooms. Hotels are confirmed only when the booking is confirmed; if one is unavailable we book a similar or next-best hotel and pass on any difference.', '디럭스 객실 기준입니다. 호텔은 예약 확정 후에 확정되며, 만실 시 동급 또는 차상위 호텔로 수배하고 차액을 반영합니다.', 'デラックスルーム利用。ホテルはご予約確定後に確定します。満室の場合は同等またはそれに次ぐホテルを手配し、差額を反映します。'],
  incH: ['Included', '포함 사항', '含まれるもの'], excH: ['Not included', '불포함 사항', '含まれないもの'], freeH: ['Complimentary', '무료 제공', '無料サービス'],
  terms: ['Check-in 14:00, check-out 12:00. Rates include only what is listed and may change with government, hotel or airline policy, taxes, fuel or currency.', '체크인 14:00, 체크아웃 12:00. 요금에는 명시된 항목만 포함되며, 정부·호텔·항공사 정책, 세금, 유류, 환율에 따라 변경될 수 있습니다.', 'チェックイン14:00、チェックアウト12:00。料金には記載項目のみ含まれ、政府・ホテル・航空会社の方針、税金、燃料、為替により変更される場合があります。'],
  rateEy: ['Package rate', '패키지 요금', 'パッケージ料金'],
  rateNote: ['per person, sharing a double or twin room', '2인 1실 기준 1인 요금', '2名1室利用時のお一人様'],
  rateTerms: ['Partner, group and series rates may differ.', '파트너·그룹·시리즈 요금은 다를 수 있습니다.', 'パートナー・団体・シリーズ料金は異なる場合があります。'],
  mine: ['Make it yours', '맞춤 일정', 'カスタマイズ'],
  mineP: ['Add nights, swap hotels, add a Maldives extension or turn it into a group or incentive tour.', '숙박 추가, 호텔 변경, 몰디브 연장, 그룹·인센티브 투어로의 변경이 가능합니다.', '延泊、ホテル変更、モルディブ延泊、団体・報奨旅行へのアレンジが可能です。'],
  moreA: ['More', '다른', 'ほかの'], moreB: ['signature tours', '시그니처 투어', 'シグネチャーツアー'],
};

let lang = 'en', view = 'home';
/* Danish and Hebrew come from i18n-xl.js, a dictionary keyed by the English text: { English: [Danish, Hebrew] } */
const t = (a) => {
  if (!Array.isArray(a)) return a;
  const i = IX[lang];
  if (a[i] != null) return a[i];
  if (i >= 3 && typeof a[0] === 'string') { const x = window.DT_XL && window.DT_XL[a[0]]; if (x && x[i - 3]) return x[i - 3]; }
  return a[0];
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = (a) => esc(t(a));
const P = (name) => esc(t(D.places[name] || [name]));
const usd = (n) => 'USD ' + n.toLocaleString('en-US');
const durOf = (x) => x.dur || S.dur;
const priceTag = (x) => x.ptxt ? `${T(S.from)} <b>${T(x.ptxt)}</b>` : x.onreq ? `<b>${T(S.onReq)}</b>` : `${T(S.from)} <b>${usd(pp(x))}</b>`;
const stopsOf = (x) => x.hotels.length ? uniq(x.hotels.map((h) => h[0])) : uniq(x.route.filter((r) => r !== 'Colombo'));
const vehCost = (n) => { const r = D.transport.find((v) => v[0] >= n); return r ? r[1] : D.busPP * n; };
const pp = (x, tier, n) => x.rates ? x.rates[tier || 0] + x.xpp + Math.round(vehCost(n || 2) / (n || 2)) : x.price;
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
  talk: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/></g></svg>',
  doc2: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17h7"/></g></svg>',
  down: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></g></svg>',
  printer: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7z"/></g></svg>',
  mail: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 7 8.5-7"/></g></svg>',
  phone: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
  pin2: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></g></svg>',
  plane: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z"/></svg>',
  doc: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="width:28px;height:28px"><g fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/></g></svg>'
};

/* ---------- views ---------- */
function vHome() {
  const land = D.tours.filter((x) => !x.abroad);
  const slides = land.map((x, i) => `<button class="slide" data-tour="${x.id}"><img src="${x.img}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}"><span><b class="t">${T(x.theme)}</b><small>${T(durOf(x))}</small></span></button>`).join('');
  const card = (x, i) => `<button class="tc" data-tour="${x.id}" data-rv style="--i:${i % 4}">
    <div class="ph"><img src="${x.img}" alt="" loading="lazy"><span class="tag l">${T(x.theme)}</span><span class="tag r">${T(durOf(x))}</span>${stk(x)}</div>
    <div class="bd">${x.sample ? `<span class="smpb">${T(S.smpTag)}</span>` : ''}<h3>${T(x.name)}</h3><p class="rt">${icon.pin}${x.route.slice(1, -1).map(P).join(' · ')}</p><p class="bl">${T(x.blurb)}</p>
    <div class="ft2"><span class="pr">${priceTag(x)}</span><span class="pr" style="text-align:right">${T(S.bestFor)}<b style="font-size:14px;white-space:normal">${T(x.best)}</b></span><span class="go">${icon.arrow}</span></div></div></button>`;
  const groups = [['sig', S.tabSig, D.tours.filter((x) => !x.onreq)], ['req', S.tabReq, D.tours.filter((x) => x.onreq && !x.abroad)], ['ab', S.tabAb, D.tours.filter((x) => x.abroad)]];
  const tabs = groups.map(([k, n, xs], i) => `<button role="tab" id="tab-${k}" aria-controls="tp-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${k}">${T(n)} <span>${xs.length}</span></button>`).join('');
  const panels = groups.map(([k, , xs], i) => `<div class="tpanel" role="tabpanel" id="tp-${k}" aria-labelledby="tab-${k}" ${i ? 'hidden' : ''}>${k === 'ab' ? `<p class="tnote">${T(S.abLead)}</p>` : k === 'req' ? `<p class="tnote">${T(S.moreLead)}</p>` : ''}<div class="tgrid g${xs.length}">${xs.map(card).join('')}</div></div>`).join('');
  const rows = D.tours.map((x) => `<tr><td><button data-tour="${x.id}">${T(x.name)}</button></td>
    <td data-l="${T(S.cStops)}">${stopsOf(x).map(P).join(', ')}<br><small class="cdur">${T(durOf(x))}</small></td>
    <td data-l="${T(S.cMom)}">${T(x.moments)}</td>
    <td data-l="${T(S.cPace)}"><span class="pill">${T(x.pace)}</span></td>
    <td data-l="${T(S.cMeals)}">${T(x.meals)}</td>
    <td data-l="${T(S.cPrice)}" class="num">${x.ptxt ? T(x.ptxt) : x.onreq ? `${T(x.sample ? S.smpTag : S.onReq)}` : usd(pp(x))}</td></tr>`).join('');
  const marq = ['Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala Coast', 'Galle', 'Mirissa', 'Anuradhapura', 'Bentota', 'Udawalawe', 'Wilpattu', 'Dambulla'].map((p) => `<span>${P(p)}</span>`).join('<i aria-hidden="true">·</i>');
  const nPics = Object.values(D.media).reduce((a, m) => a + m.n, 0);
  const facts = S.facts.map(([k, l], i) => `<div data-rv style="--i:${i}"><b ${k === '{n}' ? `data-count="${D.tours.length}"` : ''}>${k === '{n}' ? D.tours.length : esc(k)}</b><small>${T(l)}</small></div>`).join('');
  const hi = S.introHi[IX[lang]] || (IX[lang] >= 3 ? S.introHi[0].map((h) => { const x = window.DT_XL && window.DT_XL[h]; return x ? x[IX[lang] - 3] : h; }) : S.introHi[0]);
  let intro = T(S.intro); hi.forEach((h) => { intro = intro.replace(esc(h), `<mark>${esc(h)}</mark>`); });
  const first = land[0];
  return `
<section class="hx" id="hero"><div class="w hxin">
<div class="hxt">
<p class="ey ey-line">${T(S.heroEy)}</p>
<h1 class="hh" data-split>${t(S.heroH)}</h1>
<p class="lead">${T(S.heroLead2)}</p>
<div class="acts"><button class="btn gold mag" data-scroll="tours">${T(S.seeTours)} ${icon.arrow}</button><button class="btn line" data-scroll="compare">${T(S.cmpBtn)}</button></div>
<div class="hfacts">${facts}</div>
</div>
<div class="stage" id="stage">
<div class="isl3d" id="isl3d" aria-hidden="true"></div>
<span class="drag" hidden>${T(S.heroDrag)}</span>
<div class="rail"><div class="track" id="track">${slides}</div></div>
<div class="now"><img id="nowImg" src="${first.img}" alt=""><div><small>${T(S.nowRoute)} · <span id="cnt">01</span> / ${String(land.length).padStart(2, '0')}</small><b id="nowName">${T(first.name)}</b><span id="nowPrice">${priceTag(first)}</span></div>
<div class="nb"><button id="pv" aria-label="${T(S.prev)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M15 6l-6 6 6 6"/></svg></button><button id="nx" aria-label="${T(S.next)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M9 6l6 6-6 6"/></svg></button></div></div>
</div>
</div></section>

<div class="marq" aria-hidden="true"><div class="mq">${marq}<i>·</i>${marq}<i>·</i></div></div>

<section class="w intro" id="licences">
<div class="fillwrap"><p class="fill" data-fill>${intro}</p></div>
<div class="certs2">${D.certs.map((c, i) => `<article class="card cert2" data-rv style="--i:${i}">
<button class="thumb" data-cert="${i}" aria-label="${T(S.licView)}: ${T(c.title)}"><img src="${c.img.replace('.jpg', '-t.webp')}" alt="" loading="lazy" decoding="async"></button>
<div><p class="iss">${T(c.issuer)}</p><h3>${T(c.title)}</h3><p class="cr">${c.rows.slice(0, 2).map(([k, v]) => `${T(k)} ${T(v)}`).join(' · ')}</p><button class="lk" data-cert="${i}">${T(S.licView)} →</button></div></article>`).join('')}</div>
</section>

<section class="w sec" id="tours">
<div class="shead"><div><p class="ey">${T(S.toursEy)}</p><h2 class="h2 bb">${T(S.toursA)} <span class="sc">${T(S.toursB)}</span></h2></div>
<div class="tabs" role="tablist" aria-label="${T(S.tours)}">${tabs}</div></div>
<p class="lead2">${T(S.toursLead)}</p>
${panels}
<p class="swipe">${T(S.swipe)} →</p>
<div class="bld" data-rv><div><p class="ey">${T(S.bldEy)}</p><h3>${T(S.bldH)}</h3><p>${T(S.bldP)}</p><ul>${S.bldPts.map((x) => `<li>${T(x)}</li>`).join('')}</ul></div><button class="btn gold" data-build>${T(S.bldBtn)} ${icon.arrow}</button></div>
</section>

<section class="sand" id="services"><div class="w sec">
<p class="ey">${T(S.doEy)}</p><h2 class="h2 bb">${T(S.doH)}</h2>
<div class="bento">
<div class="bt b-big" data-rv style="--i:0"><span class="k">${T(S.svc[0][0])}</span><h3>${T(S.svc[0][0])}</h3><p>${T(S.svc[0][1])}</p><div class="chips">${S.chips.map((c) => `<span>${T(c)}</span>`).join('')}</div></div>
<div class="bt b-w" id="korean-guides" data-rv style="--i:1"><span class="k">${T(S.kgEy)}</span><h3>${T(S.kgH)}</h3><p class="amt"><b>USD 150</b> <span>${T(S.kgPer)} · ${T(S.kgKo)}</span></p><p class="jp">${T(S.kgJp)}: ${T(S.kgOnReq)}</p></div>
<div class="bt b-sand" data-rv style="--i:2"><span class="k">MICE</span><h3>${T(S.svc[1][0])}</h3><p>${T(S.svc[1][1])}</p><a class="lk" href="#${pre()}mice" data-go="mice">${T(S.mcMore)} →</a></div>
<div class="bt b-blue b-wide" data-rv style="--i:4"><span class="k">${T(S.pkEy)}</span><h3>${T(S.pkH)}</h3><p>${T(S.pkP).replace('{n}', nPics)}</p><button class="lk" data-go="media">${icon.down} ${T(S.mdMore)}</button></div>
<div class="bt b-w b-wide" data-rv style="--i:3"><span class="k">24 / 7</span><h3>${T(S.t247)}</h3><p>${T(S.t247p)}</p></div>
<div class="bt b-w b-wide" data-rv style="--i:5"><span class="k">${T(S.svc[3][0])}</span><h3>${T(S.svc[3][0])}</h3><p>${T(S.svc[3][1])}</p></div>
</div>
</div></section>

<section class="w" id="gallery" style="padding-top:clamp(64px,8vw,104px)"><div class="gal">
<div class="gtxt">
<p class="ey">${T(S.galEy)}</p>
<h2 class="h2 bb">${T(S.galA)} <span class="sc">${T(S.galB)}</span></h2>
<p class="gp">${T(S.galP)}</p>
<div class="gbar"><i id="gbar"></i></div>
<div class="gctl"><button id="gprev" aria-label="${T(S.prev)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M15 6l-6 6 6 6"/></svg></button><button id="gplay" aria-label="${T(S.galPause)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path id="gplayic" fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></button><button id="gnext" aria-label="${T(S.next)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M9 6l6 6-6 6"/></svg></button><span class="gnum"><b id="gnum">01</b> / ${String(D.gallery.length).padStart(2, '0')}</span></div>
<div class="gstrip"><div id="gstrip">${D.gallery.map(([n], i) => `<span data-g="${i}"><img src="img/gallery/g${String(n).padStart(2, '0')}.webp" alt="" draggable="false" loading="lazy"></span>`).join('')}</div></div>
</div>
<div class="gbig nz" id="gbig" data-reveal aria-live="off">${D.gallery.map(([n, c], i) => `<figure class="${i === 0 ? 'on' : ''}"><img src="img/gallery/g${String(n).padStart(2, '0')}.webp" alt="${T(c)}" draggable="false" ${i > 1 ? 'loading="lazy"' : ''}><figcaption>${T(c)}</figcaption></figure>`).join('')}</div>
</div></section>

<section class="w sec" id="compare">
<p class="ey">${T(S.cmpEy)}</p><h2 class="h2 bb">${T(S.cmpH)}</h2>
<details class="cmpd" id="cmpd"><summary>${T(S.cmpOpen)}</summary>
<div class="cmp"><table><thead><tr><th>${T(S.cTour)}</th><th>${T(S.cStops)}</th><th>${T(S.cMom)}</th><th>${T(S.cPace)}</th><th>${T(S.cMeals)}</th><th style="text-align:right">${T(S.cPrice)}</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="note">${T(S.cmpNote)}</p></details>
</section>

<section class="w" id="travel" style="padding-bottom:clamp(64px,8vw,96px)">
<p class="ey">${T(S.trvEy)}</p><h2 class="h2 bb">${T(S.trvH)}</h2>
<div class="trv">${S.trv.map(([h, p, k], i) => `<div class="card" data-rv style="--i:${i}"><span class="ib">${i ? icon.plane : icon.doc2}</span><p class="k">${esc(k)}</p><h3>${T(h)}</h3><p>${T(p)}</p></div>`).join('')}</div>
<p class="note">${T(S.trvNote)}</p>
</section>

<section class="ctx" id="contact"><div class="w ctxin">
<div><p class="ey">${T(S.ctEy)}</p><h2 class="h2 bb">${T(S.ctA)} <span class="sc">${T(S.ctB)}</span></h2><p class="ctl">${T(S.ctLead)}</p>
<ul class="tms">${S.tmCards.slice(0, 2).map(([h, p]) => `<li><small>${T(h)}</small><b>${T(p)}</b></li>`).join('')}</ul>
<a class="lk" href="#${pre()}terms" data-go="terms">${T(S.tmRead)} →</a></div>
<div class="ctc">
<a class="ct ct1" href="mailto:inboundtravel@deimagroup.com"><span class="ib">${icon.mail}</span><span><small>${T(S.ctMail)}</small><b>inboundtravel@deimagroup.com</b></span>${icon.arrow}</a>
<div class="ct"><span class="ib">${icon.phone}</span><span><small>${T(S.ctPhone)}</small><b><a href="tel:+94112366966">+94 112 366 966</a> · <a href="tel:+94713321321">+94 713 321 321</a></b></span></div>
<div class="ct"><span class="ib">${icon.pin2}</span><span><small>${T(S.ctAddr)}</small><b>${T(S.ctAddrV)}</b></span></div>
</div>
</div></section>
<dialog id="certbox" class="certbox"><form method="dialog"><button class="x" aria-label="${T(S.close)}">✕</button></form><img id="certimg" alt=""></dialog>
`;
}

function mapSvg(x) {
  const pr = (lon, lat) => [(lon - 79.55) * 110, (9.95 - lat) * 110];
  const stops = uniq(x.route);
  const pts = stops.map((r) => pr(D.map.places[r][0], D.map.places[r][1]));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  let x0 = Math.min(...xs) - 100, x1 = Math.max(...xs) + 135, y0 = Math.min(...ys) - 40, y1 = Math.max(...ys) + 40;
  let w = x1 - x0, h = y1 - y0;
  if (w / h < 0.9) { const nw = h * 0.9; x0 -= (nw - w) / 2; w = nw; } else if (w / h > 1.1) { const nh = w / 1.1; y0 -= (nh - h) / 2; h = nh; }
  const k = w / 240;
  const line = x.route.map((r) => pr(D.map.places[r][0], D.map.places[r][1]).map((v) => v.toFixed(1)).join(',')).join(' ');
  const dots = stops.map((r, i) => {
    const [, , anc, dx, dy] = (x.lbl && x.lbl[r]) ? [0, 0, ...x.lbl[r]] : D.map.places[r];
    const [px, py] = pts[i];
    const start = r === 'Colombo';
    return `<g><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${((start ? 6.5 : 5) * k).toFixed(1)}" class="${start ? 'm0' : 'm1'}" style="stroke-width:${(2 * k).toFixed(1)}"/><text x="${(px + dx * k).toFixed(1)}" y="${(py + dy * k).toFixed(1)}" text-anchor="${anc}" style="font-size:${(12 * k).toFixed(1)}px;stroke-width:${(4 * k).toFixed(1)}px">${P(r)}</text></g>`;
  }).join('');
  return `<svg class="map" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="${T(S.mapAlt)}"><path class="isle" d="${D.map.outline}" style="stroke-width:${(1.4 * k).toFixed(1)}"/><polyline class="rt" points="${line}" style="stroke-width:${(2.4 * k).toFixed(1)};stroke-dasharray:${(6 * k).toFixed(1)} ${(5 * k).toFixed(1)}"/>${dots}</svg>`;
}

function calcHtml(x) {
  const opts = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}" ${n === 0 ? 'selected' : ''}>${n ? n + ' ' + T(S.daysU) : T(S.none)}</option>`).join('');
  const r = x.rates;
  return `<div class="card calc" data-id="${x.id}">
<h3>${T(S.calH)}</h3>
${r ? `<div class="crow"><label for="tier">${T(S.calHotel)}</label><select id="tier"><option value="0">${T(S.h4)}</option><option value="1">${T(S.h5)}</option></select></div>` : ''}
<div class="crow"><label for="pax">${T(S.calPax)}</label><div class="step"><button type="button" data-step="-1" aria-label="${T(S.fewer)}">−</button><input id="pax" type="number" inputmode="numeric" min="2" max="60" value="2"><button type="button" data-step="1" aria-label="${T(S.more)}">+</button></div></div>
<div class="crow"><label for="gdays">${T(S.calGuide)}</label><select id="gdays">${opts}</select></div>
<dl class="cres">${r ? `<div><dt>${T(S.calHot)}</dt><dd id="cHot"></dd></div><div><dt>${T(S.calSight)}</dt><dd id="cSight"></dd></div><div><dt>${T(S.calVeh)}</dt><dd id="cVeh"></dd></div>` : `<div><dt>${T(S.calTour)}</dt><dd id="cTour"></dd></div>`}<div><dt>${T(S.calGd)}</dt><dd id="cGuide"></dd></div><div class="tot"><dt>${T(S.calTotal)}</dt><dd id="cTotal"></dd></div><div><dt>${T(S.calPP)}</dt><dd id="cPP"></dd></div></dl>
<p class="cnote">${T(S.calNote).replace('{b}', D.busPP)}</p>
<details class="qreq noprint"><summary>${T(S.qH)}</summary>
<form id="qForm" novalidate>
<label class="f"><span>${T(S.qAg)} *</span><input name="agency" required autocomplete="organization"><span class="err" hidden></span></label>
<label class="f"><span>${T(S.qMail)} *</span><input name="email" type="email" required autocomplete="email"><span class="err" hidden></span></label>
<label class="f"><span>${T(S.qDate)}</span><input name="arrival" type="date"></label>
<label class="f"><span>${T(S.qNotes)}</span><textarea name="notes" rows="3"></textarea></label>
<button class="btn" type="submit">${T(S.qSend)}</button>
<div class="done" id="qDone" hidden></div>
</form></details></div>`;
}
function calcInit() {
  const c = document.querySelector('.calc'); if (!c) return;
  const x = tour(c.dataset.id), pax = c.querySelector('#pax'), gd = c.querySelector('#gdays'), tier = c.querySelector('#tier');
  const upd = () => {
    let n = Math.round(+pax.value || 2); n = Math.max(2, Math.min(60, n));
    let trip;
    if (x.rates) {
      const hot = x.rates[+tier.value] * n, sight = x.xpp * n, veh = vehCost(n); trip = hot + sight + veh;
      c.querySelector('#cHot').textContent = usd(hot); c.querySelector('#cSight').textContent = usd(sight); c.querySelector('#cVeh').textContent = usd(veh);
    } else { trip = x.price * n; c.querySelector('#cTour').textContent = usd(trip); }
    const guide = D.guideFee * (+gd.value), tot = trip + guide;
    c.querySelector('#cGuide').textContent = +gd.value ? usd(guide) : '—';
    c.querySelector('#cTotal').textContent = usd(tot);
    c.querySelector('#cPP').textContent = usd(Math.round(tot / n));
    c._q = { n, tier: tier ? +tier.value : -1, gdays: +gd.value, lines: [...c.querySelectorAll('.cres div')].map((d) => d.querySelector('dt').textContent + ': ' + d.querySelector('dd').textContent) };
  };
  c.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => { pax.value = Math.max(2, Math.min(60, (+pax.value || 2) + +b.dataset.step)); upd(); }));
  pax.addEventListener('input', upd); pax.addEventListener('change', () => { pax.value = Math.max(2, Math.min(60, Math.round(+pax.value || 2))); upd(); });
  gd.addEventListener('change', upd); if (tier) tier.addEventListener('change', upd); upd();
  const f = document.getElementById('qForm');
  f.addEventListener('submit', (e) => {
    e.preventDefault(); let first = null;
    f.querySelectorAll('[required]').forEach((inp) => {
      let msg = '';
      if (!inp.value.trim()) msg = t(S.mNeed); else if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) msg = t(S.mBad);
      const er = inp.parentElement.querySelector('.err'); er.textContent = msg; er.hidden = !msg; inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (msg && !first) first = inp;
    });
    if (first) { first.focus(); return; }
    const fd = new FormData(f), q = c._q;
    const body = ['Quote request · Deima Travels & Tours', '', 'Tour: ' + x.name[0] + ' (' + durOf(x)[0] + ')', 'Agency: ' + fd.get('agency'), 'Email: ' + fd.get('email'),
      'Arrival: ' + (fd.get('arrival') || 'to be confirmed'), 'Travellers: ' + q.n, q.tier >= 0 ? 'Hotels: ' + (q.tier ? '5-star' : '4-star') : '', 'Korean guide days: ' + q.gdays,
      '', 'Estimate shown on the partner site:', ...q.lines, '', 'Notes:', fd.get('notes') || '—'].filter((v, i, a) => v !== '' || a[i - 1] !== '').join('\n');
    const mail = 'mailto:inboundtravel@deimagroup.com?subject=' + encodeURIComponent(t(S.subjQ) + ' · ' + x.name[0] + ' · ' + fd.get('agency')) + '&body=' + encodeURIComponent(body);
    const box = document.getElementById('qDone'); box.hidden = false;
    box.innerHTML = `<p>${T(S.qDoneP)}</p><pre id="qSum"></pre><div class="acts"><a class="btn" href="${mail}">${T(S.mOpen)}</a><button type="button" class="btn ghost" id="qCp">${T(S.mCopy)}</button></div>`;
    document.getElementById('qSum').textContent = body;
    document.getElementById('qCp').onclick = async (ev) => { try { await navigator.clipboard.writeText(body); ev.target.textContent = t(S.mCopied); } catch (err) { const r = document.createRange(); r.selectNodeContents(document.getElementById('qSum')); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); } };
  });
}
let galTimer = null;
function galleryInit() {
  const big = document.getElementById('gbig'); if (!big) return;
  const figs = [...big.children], thumbs = [...document.querySelectorAll('#gstrip span')], n = figs.length;
  const bar = document.getElementById('gbar'), num = document.getElementById('gnum'), strip = document.getElementById('gstrip');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, playing = !reduce, hover = false;
  const show = (k) => {
    i = (k + n) % n;
    figs.forEach((f, j) => f.classList.toggle('on', j === i));
    thumbs.forEach((t, j) => t.classList.toggle('on', j === i));
    num.textContent = String(i + 1).padStart(2, '0');
    const t = thumbs[i]; strip.style.transform = `translateX(${-Math.max(0, t.offsetLeft - 8)}px)`;
    bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = playing && !hover ? 'gbar 4s linear' : 'none';
  };
  const tick = () => { clearTimeout(galTimer); if (playing && !hover) galTimer = setTimeout(() => { show(i + 1); tick(); }, 4000); };
  const setPlay = (p) => { playing = p; const b = document.getElementById('gplay'); b.setAttribute('aria-label', t(p ? S.galPause : S.galPlay)); document.getElementById('gplayic').setAttribute('d', p ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5l11 7-11 7z'); show(i); tick(); };
  document.getElementById('gprev').onclick = () => { show(i - 1); tick(); };
  document.getElementById('gnext').onclick = () => { show(i + 1); tick(); };
  document.getElementById('gplay').onclick = () => setPlay(!playing);
  thumbs.forEach((th, j) => th.addEventListener('click', () => { show(j); tick(); }));
  big.addEventListener('mouseenter', () => { hover = true; show(i); clearTimeout(galTimer); });
  big.addEventListener('mouseleave', () => { hover = false; show(i); tick(); });
  big.addEventListener('contextmenu', (e) => e.preventDefault());
  document.getElementById('gallery').addEventListener('contextmenu', (e) => { if (e.target.tagName === 'IMG') e.preventDefault(); });
  setPlay(playing);
}
function qrName(v) { return (lang === 'en' ? '' : lang + '-') + v; }

function uniq(a) { return a.filter((v, i) => a.indexOf(v) === i); }

function vTour(x) {
  const inc = x.own ? x.inc : D.common.inc.concat(x.inc || []);
  const exc = x.own ? x.exc : D.common.exc.concat(x.exc || []);
  const free = x.own ? [] : D.common.free.concat(x.free || []);
  const li = (arr, ic) => arr.map((a) => `<li>${ic}<span>${T(a)}</span></li>`).join('');
  const days = x.days.map((d, i) => {
    const h = x.hotels[i];
    const stay = h ? `${T(S.night)} · ${P(h[0])}` : (i === x.days.length - 1 ? T(S.depart) : '');
    return `<li class="card" data-rv><div class="dn"><small>${T(S.day)}</small><b>${d[2] || i + 1}</b></div><div><h4>${dayTitle(d[0])}</h4><p>${T(d[1])}</p>${stay ? `<span class="stay">${icon.bed}${stay}</span>` : ''}</div></li>`;
  }).join('');
  const two = x.hotels.length && x.hotels[0].length > 2;
  const hot = x.hotels.map((h, i) => `<tr><td>${i + 1}</td><td>${P(h[0])}</td><td>${esc(h[1])}</td>${two ? `<td>${esc(h[2])}</td>` : x.own ? '' : '<td>Deluxe</td>'}</tr>`).join('');
  const more = D.tours.filter((o) => o.id !== x.id).map((o) => `<button data-tour="${o.id}"><img src="${o.img}" alt="" loading="lazy"><span class="bb">${T(o.theme)}</span></button>`).join('');
  const facts = [[S.fDur, x.durL || S.fDurV], [S.fStart, x.abroad ? S.fStartAb : S.fStartV], [S.fTrans, S.fTransV], [S.cMeals, x.meals], [S.cPace, x.pace], [S.bestFor, x.best], [S.fHi, x.key]];
  return `
<div class="phead printonly"><img src="img/logo-color.png" alt="Deima Travels" width="499" height="160"><span>Deima Travels &amp; Tours (Pvt) Ltd · 483 Galle Road, Colombo 03<br>inboundtravel@deimagroup.com · +94 112 366 966 · +94 713 321 321</span></div>
<div class="pwl printonly" id="pwl"></div>
<section class="thero"><div class="box" data-reveal><img src="${x.hero}" alt="" fetchpriority="high">${stk(x)}
<div class="w"><p class="crumb"><button data-go="home" data-then="tours">${T(S.tours)}</button> / ${T(x.theme)}</p><h1 class="bb">${T(x.name)}</h1></div>
</div></section>
<div class="w"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('')}</dl></div>
${x.sample ? `<div class="w"><p class="smpbar" role="note">${icon.check}<span><b>${T(S.smpTag)}</b> · ${T(S.smpNote)}</span></p></div>` : ''}
<div class="w tlay">
<div>
<p class="intro">${T(x.intro)}</p>
${x.abroad ? '' : `<h2 class="h3 bb">${T(S.routeH)}</h2>
<div class="rmap card"><div class="mapbox">${mapSvg(x)}</div><div><ol class="route">${x.route.map((r) => `<li><span>${P(r)}</span></li>`).join('')}</ol><p class="note">${T(S.routeNote)}</p></div></div>`}
<h2 class="h3 bb">${T(S.daysH)}</h2>
<div class="tlw"><span class="tlp" aria-hidden="true"><i></i></span><ol class="days tl">${days}</ol></div>
${x.hotels.length ? `<h2 class="h3 bb">${T(S.hotH)}</h2>
<div class="card htab${two ? ' two' : ''}"><table><thead><tr><th>${T(S.hDay)}</th><th>${T(S.hLoc)}</th>${two ? `<th>${T(S.h4)}</th><th>${T(S.h5)}</th>` : x.own ? `<th>${T(S.hHotelS)}</th>` : `<th>${T(S.hHotel)}</th><th>${T(S.hRoom)}</th>`}</tr></thead><tbody>${hot}</tbody></table></div>
<p class="note">${T(x.own ? S.hNoteOwn : S.hNote)}</p>` : ''}
<div class="noprint">${photoStrip(x)}</div>
<div class="ie" style="margin-top:36px">
<div class="card"><h4>${T(S.incH)}</h4><ul style="color:#1E5BD8">${li(inc, icon.check)}</ul></div>
<div class="card x"><h4>${T(S.excH)}</h4><ul>${li(exc, icon.x)}</ul></div>
${free.length ? `<div class="card f"><h4>${T(S.freeH)}</h4><ul>${li(free, icon.gift)}</ul></div>` : ''}
</div>
${x.rates ? `<h2 class="h3 bb grph">${T(S.grpH)}</h2>
<div class="card htab grp"><table><thead><tr><th>${T(S.grpPax)}</th><th>${T(S.h4)}</th><th>${T(S.h5)}</th></tr></thead><tbody>${D.transport.map(([n, , v]) => `<tr><td>${n} <span class="vv">${T(v)}</span></td><td>${usd(pp(x, 0, n))}</td><td>${usd(pp(x, 1, n))}</td></tr>`).join('')}</tbody></table></div>
<p class="note grpnote">${T(S.grpNote)}</p>` : ''}
<h2 class="h3 bb">${T(S.tipsH)}</h2>
<ul class="card tips">${(x.tips || []).concat(x.own ? [] : D.common.tips).map((a) => `<li>${icon.check}<span>${T(a)}</span></li>`).join('')}</ul>
<p class="note">${T(S.terms)}</p>
</div>
<aside class="side">
${x.gt ? `<div class="price"><p class="ey">${T(S.rateEy)}</p><p class="amt"><small>USD</small>${Math.min(...x.gt.rows.map((r) => r[1])).toLocaleString('en-US')}</p><p>${T(S.gtFrom)}</p>
<table class="gtab"><thead><tr><th>${T(S.gtPax)}</th><th>${T(S.gtExe)}</th><th>${T(S.gtLux)}</th></tr></thead><tbody>${x.gt.rows.map(([n, e, l]) => `<tr><td>${n}</td><td>${usd(e)}</td><td>${usd(l)}</td></tr>`).join('')}</tbody></table>
<p class="gtv"><b>${T(S.gtExe)}</b> ${T(S.gtExeV)}<br><b>${T(S.gtLux)}</b> ${T(S.gtLuxV)}</p>
<dl class="rb"><dd><span>${T(S.gtSgl)}</span><b>+ ${usd(x.gt.single)}</b></dd><dt>${T(S.gtUp)}</dt>${x.gt.lux.map(([n, c, p]) => `<dd><span>${T(n)} · ${esc(c)} ${T(S.gtCap)}</span><b>+ ${usd(p)}</b></dd>`).join('')}</dl>
<p class="peak">${T(S.gtNote)}</p>
<a class="tlink noprint" href="#${pre()}terms" data-go="terms">${T(S.tmTour)} →</a></div>` : `${x.onreq ? `<div class="price"><p class="ey">${T(S.rateEy)}</p>${x.sample ? `<p class="smpb">${T(S.smpTag)}</p>` : ''}<p class="amt onr">${x.ptxt ? T(x.ptxt) : T(S.onReq)}</p><p>${T(x.pnote || (x.sample ? S.smpNote : S.onReqP))}</p><a class="btn" style="background:#7CC4FA;color:#071E4A;margin-top:12px" href="mailto:inboundtravel@deimagroup.com?subject=${encodeURIComponent('Quote request · ' + x.name[0])}">${T(S.askQ)}</a>
<a class="tlink noprint" href="#${pre()}terms" data-go="terms">${T(S.tmTour)} →</a></div>` : `<div class="price"><p class="ey">${T(S.rateEy)}</p><p class="amt"><small>USD</small>${pp(x).toLocaleString('en-US')}</p><p>${x.rates ? T(S.rateFrom) : T(S.rateNote)} · ${T(x.meals)}</p>
${x.rates ? `<dl class="rb"><dt>${T(S.rbHotel)}</dt><dd><span>${T(S.h4)}</span><b>${usd(x.rates[0])}</b></dd><dd><span>${T(S.h5)}</span><b>${usd(x.rates[1])}</b></dd>
<dt>${T(S.rbSight)}</dt><dd><span>${T(S.rbPP)}</span><b>${usd(x.xpp)}</b></dd>
<dt>${T(S.rbTrans)}</dt>${D.transport.map(([n, c, v]) => `<dd><span>${n} ${T(S.paxU)} · ${T(v)}</span><b>${usd(c)}</b></dd>`).join('')}<dd><span>${T(S.busRow)}</span><b>${T(S.busFrom).replace('{b}', D.busPP)}</b></dd></dl>
<p class="peak">${T(S.peak)}</p>` : ''}<p>${T(S.rateTerms)}</p>
<a class="tlink noprint" href="#${pre()}terms" data-go="terms">${T(S.tmTour)} →</a>
</div>`}`}
${x.onreq || x.gt ? '' : calcHtml(x)}
<div class="card kgcard"><p class="ey">${T(S.kgAdd)}</p><h3>${T(S.kgShort)}</h3><p class="amt"><small>USD</small>150 <span>${T(S.kgPer)}</span></p><p>${T(S.kgTour)}</p><p class="kgj2">${T(S.kgTourJp)}</p></div>
<div class="card minec" style="padding:22px;font-size:15px;color:#2C3D63"><b style="color:var(--navy)">${T(S.mine)}</b><p style="margin:6px 0 0">${T(S.mineP)}</p>
${x.abroad ? '' : `<button class="btn small bldt noprint" data-build="${x.id}">${T(S.bldTour)} ${icon.arrow}</button>`}
<p class="tct"><a href="mailto:inboundtravel@deimagroup.com">inboundtravel@deimagroup.com</a><br><a href="tel:+94112366966">+94 112 366 966</a> · <a href="tel:+94713321321">+94 713 321 321</a></p></div>
<div class="card share noprint"><img src="img/qr/${qrName('tour-' + x.id)}.png" alt="QR code" width="120" height="120"><div><h3>${T(S.qrH)}</h3><p>${T(S.qrP)}</p><a href="img/qr/${qrName('tour-' + x.id)}.png" download="Deima-${x.id}-${lang}-QR.png">${T(S.qrDl)}</a></div></div>
<div class="card prt noprint"><h3>${T(S.prH)}</h3>
<label class="wlc"><input type="checkbox" id="wl"> ${T(S.wlL)}</label><p class="wlh">${T(S.wlP)}</p>
<label class="f" id="wlnw" hidden><span>${T(S.wlN)}</span><input id="wln" autocomplete="organization"></label>
<button class="btn ghost" id="printBtn" type="button">${icon.printer} ${T(S.print)}</button></div>
</aside>
</div>
<section class="dark"><div class="w" style="padding-top:56px;padding-bottom:64px">
<h2 class="h2 bb">${T(S.moreA)} <span class="sc">${T(S.moreB)}</span></h2>
<div class="more">${more}</div>
</div></section>`;
}
function dayTitle(a) { return T(a).replace(/→/g, '<span aria-hidden="true" style="color:#7AA3D9"> → </span>'); }


function vMice() {
  const M = D.mice, R = M.rfp;
  const req = `<abbr title="${T(S.fReq)}" style="text-decoration:none;color:#C2410C">*</abbr>`;
  const sel = (name, opts, label, required) => `<label class="f"><span>${label}${required ? ' ' + req : ''}</span><select name="${name}" ${required ? 'required' : ''}><option value="">${T(S.fPick)}</option>${opts.map((o) => `<option value="${esc(Array.isArray(o) ? o[0] : o)}">${Array.isArray(o) ? T(o) : esc(o)}</option>`).join('')}</select><span class="err" hidden></span></label>`;
  const chk = (name, opts, label, required) => `<fieldset class="full" data-group="${name}" ${required ? 'data-req="1"' : ''}><legend>${label}${required ? ' ' + req : ''}</legend><div class="chips">${opts.map((o) => `<label><input type="checkbox" name="${name}" value="${esc(o[0])}">${T(o)}</label>`).join('')}</div><span class="err" hidden></span></fieldset>`;
  return `
<section class="thero"><div class="box mchero"><img src="img/hero-beach.webp" alt="" fetchpriority="high">
<div class="w"><p class="crumb"><button data-go="home">${T(S.home)}</button> / MICE</p><p class="ey" style="color:#9CCBFB;margin-top:10px">${T(S.mcEy)}</p><h1 class="bb">${T(S.mcA)} <span class="sc" style="color:#7CC4FA">${T(S.mcB)}</span></h1>
<p class="mclead">${T(S.mcLead)}</p><button class="btn" style="background:#7CC4FA;color:#071E4A" data-scroll="rfp">${T(S.rfpBtn)} ${icon.arrow}</button></div>
</div></section>
<div class="w"><dl class="facts mcstats">${M.stats.map(([a, b]) => `<div><dd>${T(a)}</dd><dt>${T(b)}</dt></div>`).join('')}</dl></div>

<section class="w" style="padding-top:clamp(56px,7vw,88px)">
<h2 class="h2 bb">${T(S.pillH)}</h2>
<div class="pill4">${M.pillars.map((p) => `<article class="card"><span class="pk bb">${p.k}</span><h3>${T(p.name)}</h3><p>${T(p.what)}</p><dl><dt>${T(S.groupL)}</dt><dd>${T(p.size)}</dd><dt>${T(S.needL)}</dt><dd>${T(p.needs)}</dd></dl></article>`).join('')}</div>
</section>

<section class="dark" style="margin-top:clamp(56px,7vw,88px)"><div class="w band">
<p class="ey">${T(S.stEy)}</p><h2 class="h2 bb">${T(S.stH)}</h2>
<ol class="stages">${M.stages.map(([h, p], i) => `<li><span class="bb">${i + 1}</span><h3>${T(h)}</h3><p>${T(p)}</p></li>`).join('')}</ol>
</div></section>

<section class="w" style="padding-top:clamp(56px,7vw,88px)">
<h2 class="h2 bb">${T(S.whyH)}</h2>
<div class="why4">${M.why.map(([h, p]) => `<div class="card"><h3>${T(h)}</h3><p>${T(p)}</p></div>`).join('')}</div>
</section>

<section class="w" id="venues" style="padding-top:clamp(56px,7vw,88px)">
<p class="ey">${T(S.venEy)}</p><h2 class="h2 bb">${T(S.venH)}</h2>
<div class="vfilter" role="group" aria-label="${T(S.filterL)}">${M.regions.map(([k, n], i) => `<button data-reg="${k}" class="${i === 0 ? 'on' : ''}" aria-pressed="${i === 0}">${T(n)}</button>`).join('')}</div>
<div class="hubs">${M.hubs.map((h) => `<article class="card hub" data-r="${h.r}"><div class="hph${h.img ? '' : ' noimg'}">${h.img ? `<img src="${h.img}" alt="" loading="lazy">` : ''}<h3>${T(h.name)}</h3></div><div class="hbd"><p class="lb">${T(S.venLbl)}</p><p class="vn">${esc(h.venues)}</p><p class="lb">${T(S.bestL)}</p><p>${T(h.best)}</p><p class="lb">${T(S.hiL)}</p><p>${T(h.hi)}</p></div></article>`).join('')}</div>
</section>

<section class="w" style="padding-top:clamp(56px,7vw,88px)">
<h2 class="h2 bb">${T(S.expH)}</h2>
<div class="why4 exp">${M.exp.map(([h, p]) => `<div class="card"><h3>${T(h)}</h3><p>${T(p)}</p></div>`).join('')}</div>
</section>

<section class="w" style="padding-top:clamp(56px,7vw,88px)">
<div class="dmc"><h2 class="h2 bb">${T(S.dmcH)}</h2><ul>${M.dmc.map(([h, p]) => `<li><span class="ib">${icon.check}</span><div><b>${T(h)}</b><p>${T(p)}</p></div></li>`).join('')}</ul></div>
</section>

<section class="w" id="rfp" style="padding-top:clamp(56px,7vw,88px);padding-bottom:clamp(64px,8vw,100px)">
<div class="rfpwrap">
<div><p class="ey">${T(S.rfpEy)}</p><h2 class="h2 bb">${T(S.rfpH)}</h2><p class="intro" style="margin-top:12px">${T(S.rfpLead)}</p>
<p class="note">inboundtravel@deimagroup.com · +94 112 366 966 · +94 713 321 321</p></div>
<form class="form rfp" id="rfpForm" novalidate>
<label class="f"><span>${T(S.fName)} ${req}</span><input name="name" required placeholder="${T(S.fNamePh)}" autocomplete="name"><span class="err" hidden></span></label>
<label class="f"><span>${T(S.fCo)} ${req}</span><input name="company" required autocomplete="organization"><span class="err" hidden></span></label>
<label class="f"><span>${T(S.fMail)} ${req}</span><input name="email" type="email" required autocomplete="email"><span class="err" hidden></span></label>
<label class="f"><span>${T(S.fPhone)} ${req}</span><input name="phone" type="tel" required placeholder="+82 10 …" autocomplete="tel"><span class="err" hidden></span></label>
${sel('market', R.markets, T(S.fMarket), true)}
${sel('size', R.sizes, T(S.fSize), true)}
${chk('category', R.cats, T(S.fCat), true)}
<label class="f"><span>${T(S.fArr)} ${req}</span><input name="arrival" type="date" required><span class="err" hidden></span></label>
<label class="f"><span>${T(S.fDep)} ${req}</span><input name="departure" type="date" required><span class="err" hidden></span></label>
<label class="flex full"><input type="checkbox" name="flexible" value="yes"> ${T(S.fFlex)}</label>
${chk('dest', R.dests, T(S.fDest), false)}
${sel('hotel', R.hotel, T(S.fHotel), true)}
<label class="f"><span>${T(S.fRooms)} ${req}</span><input name="rooms" required placeholder="40 / 10"><span class="err" hidden></span></label>
${chk('meeting', R.meet, T(S.fMeet), false)}
${chk('services', R.svc, T(S.fSvc), false)}
${sel('budget', R.budget, T(S.fBud), false)}
<label class="f full">${T(S.fNotes)}<textarea name="notes" rows="4" placeholder="${T(S.fNotesPh)}"></textarea></label>
<button class="btn full" type="submit" style="min-height:56px;font-size:16.5px">${T(S.fSend)}</button>
<div class="done" id="rfpDone" hidden></div>
</form>
</div>
</section>
<a class="btn rfpfab noprint" href="#rfp" data-scroll="rfp">${T(S.rfpBtn)}</a>`;
}

function rfpInit() {
  document.querySelectorAll('.vfilter button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.vfilter button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('.hub').forEach((h) => { h.hidden = b.dataset.reg !== 'all' && h.dataset.r !== b.dataset.reg; });
  }));
  const fab = document.querySelector('.rfpfab'), sec = document.getElementById('rfp');
  if (fab && sec && 'IntersectionObserver' in window) new IntersectionObserver((en) => { fab.hidden = en[0].isIntersecting; }, { rootMargin: '0px 0px -30% 0px' }).observe(sec);
  const f = document.getElementById('rfpForm'); if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    const flag = (el, msg) => { const err = el.querySelector(':scope > .err') || el.parentElement.querySelector('.err'); if (err) { err.textContent = msg; err.hidden = !msg; } if (msg && !first) first = el; };
    f.querySelectorAll('[required]').forEach((inp) => {
      let msg = '';
      if (!inp.value.trim()) msg = t(S.mNeed);
      else if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) msg = t(S.mBad);
      inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); flag(inp, msg);
    });
    f.querySelectorAll('fieldset[data-req]').forEach((fs) => flag(fs, fs.querySelector('input:checked') ? '' : t(S.mPickOne)));
    if (first) { (first.focus ? first : first.querySelector('input')).focus(); return; }
    const fd = new FormData(f), all = (k) => fd.getAll(k).join(', ') || '—';
    const body = ['MICE request for proposal · Deima Travels & Tours', '',
      'Contact: ' + fd.get('name'), 'Company / agency: ' + fd.get('company'), 'Email: ' + fd.get('email'), 'WhatsApp / phone: ' + fd.get('phone'),
      'Source market: ' + fd.get('market'), 'Event type: ' + all('category'), 'Group size: ' + fd.get('size'),
      'Dates: ' + fd.get('arrival') + ' to ' + fd.get('departure') + (fd.get('flexible') ? ' (flexible)' : ''),
      'Destinations: ' + all('dest'), 'Hotel category: ' + fd.get('hotel'), 'Rooms (twin / single): ' + fd.get('rooms'),
      'Meeting / gala needs: ' + all('meeting'), 'Special services: ' + all('services'), 'Budget per guest: ' + (fd.get('budget') || '—'),
      '', 'Event brief / notes:', fd.get('notes') || '—'].join('\n');
    const mail = 'mailto:inboundtravel@deimagroup.com?subject=' + encodeURIComponent(t(S.subjM) + ' · ' + fd.get('company')) + '&body=' + encodeURIComponent(body);
    const box = document.getElementById('rfpDone'); box.hidden = false;
    box.innerHTML = `<h3>${T(S.rfpDoneH)}</h3><p>${T(S.rfpDoneP)}</p><pre id="rfpSum"></pre><div class="acts"><a class="btn" href="${mail}">${T(S.mOpen)}</a><button type="button" class="btn ghost" id="rfpCp">${T(S.mCopy)}</button></div>`;
    document.getElementById('rfpSum').textContent = body;
    document.getElementById('rfpCp').onclick = async (ev) => {
      try { await navigator.clipboard.writeText(body); ev.target.textContent = t(S.mCopied); }
      catch (err) { const r = document.createRange(); r.selectNodeContents(document.getElementById('rfpSum')); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); }
    };
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

const SU = (id, w, h) => id.startsWith('http') ? `${id}?auto=compress&cs=tinysrgb&w=${w}${h ? '&h=' + h : ''}&fit=crop` : `https://images.unsplash.com/${id}?w=${w}${h ? '&h=' + h : ''}&q=75&auto=format&fit=crop`;
const stk = (x) => x.stockCover ? `<span class="stkb">${T(S.stkTag)}</span>` : (x.credit ? `<span class="stkb cr">${esc(x.credit)}</span>` : '');
const hasPics = (id) => D.media[id] || (D.stock && D.stock[id]);
function mImg(k, i) { return `media/${k}/deima-${k}-${String(i).padStart(2, '0')}`; }
function vMedia(sel) {
  const ids = D.tours.map((x) => x.id).filter(hasPics);
  const cur = ids.includes(sel) ? sel : ids[0], x = tour(cur), st = !D.media[cur] && D.stock[cur], m = D.media[cur] || { n: st.length };
  const tabs = ids.map((id) => `<button role="tab" aria-selected="${id === cur}" class="${id === cur ? 'on' : ''}" data-go="media-${id}"><img src="${D.media[id] ? mImg(id, 1).replace(`deima-${id}`, `t/deima-${id}`) + '.webp' : SU(D.stock[id][0][0], 120, 120)}" alt="" loading="lazy">${T(tour(id).theme)}<small>${D.media[id] ? D.media[id].n : D.stock[id].length}</small></button>`).join('');
  const grid = st ? st.map(([pid, who, what], i) => `<figure class="mtile"><button type="button" class="mview" data-full="${SU(pid, 1800)}" aria-label="${T(S.mdView)} ${i + 1}"><img src="${SU(pid, 520)}" alt="${esc(what)}" loading="lazy" decoding="async"></button><a class="mdl" href="${SU(pid, 2400)}&fm=jpg&dl=deima-${cur}-${String(i + 1).padStart(2, '0')}.jpg" aria-label="${T(S.mdOne)} ${i + 1}">${icon.down}</a><figcaption class="cred">${T(S.mdPhoto)}: ${esc(who)}${pid.startsWith('http') ? '' : ' / Unsplash'}</figcaption></figure>`).join('') : Array.from({ length: m.n }, (_, i) => { const p = mImg(cur, i + 1), f = p.split('/').pop(); return `<figure class="mtile"><button type="button" class="mview" data-full="${p}.jpg" aria-label="${T(S.mdView)} ${i + 1}"><img src="${p.replace(`deima-${cur}`, `t/deima-${cur}`)}.webp" alt="${T(x.theme)} · ${i + 1}" loading="lazy" decoding="async"></button><a class="mdl" href="${p}.jpg" download="${f}.jpg" aria-label="${T(S.mdOne)} ${i + 1}">${icon.down}</a></figure>`; }).join('');
  return `
<section class="thero"><div class="box mdhero"><img src="img/hero-home.webp" alt="" fetchpriority="high">
<div class="w"><p class="crumb"><button data-go="home">${T(S.home)}</button> / ${T(S.mdNav)}</p><p class="ey" style="color:#9CCBFB;margin-top:10px">${T(S.mdEy)}</p><h1 class="bb">${T(S.mdH)}</h1><p class="mclead">${T(S.mdLead)}</p></div>
</div></section>
<section class="w media" style="padding-top:clamp(36px,5vw,64px);padding-bottom:clamp(64px,8vw,100px)">
<div class="mtabs" role="tablist">${tabs}</div>
<div class="mhead"><div><h2 class="h2 bb">${T(x.name)}</h2><p class="note">${m.n} ${T(S.mdPhotos)} · ${T(st ? S.mdStock : S.mdNote)}</p></div>
<div class="macts"><button class="btn ghost" data-tour="${cur}">${T(S.viewTour)} ${icon.arrow}</button>${st ? '' : `<a class="btn" href="https://systemdeima.github.io/deima-travels-partners/media/${cur}/Deima-${cur}-photos.zip" download>${icon.down} ${T(S.mdAll)} · ${m.n} ${T(S.mdPhotos)} · ${m.mb} MB</a>`}</div></div>
<div class="mgrid">${grid}</div>
</section>
<dialog id="mbox" class="certbox mbox"><form method="dialog"><button class="x" aria-label="${T(S.close)}">✕</button></form><img id="mimg" alt=""><a class="btn" id="mdl" href="#" download>${icon.down} ${T(S.mdOne)}</a></dialog>`;
}
function photoStrip(x) {
  const stp = !D.media[x.id] && D.stock && D.stock[x.id];
  const m = D.media[x.id] || (stp && { n: stp.length }); if (!m) return '';
  const k = Math.min(6, m.n);
  return `<h2 class="h3 bb">${T(S.mdTourH)}</h2>${stp ? `<p class="note" style="margin-top:-6px">${T(x.id.startsWith('golf') ? S.stkGolf : S.stkNote)}</p>` : ''}
<div class="pstrip">${Array.from({ length: k }, (_, i) => `<button data-go="media-${x.id}" aria-label="${T(S.mdView)} ${i + 1}"><img src="${stp ? SU(stp[i][0], 300, 300) : mImg(x.id, i + 1).replace(`deima-${x.id}`, `t/deima-${x.id}`) + '.webp'}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>
<a class="tlink2 noprint" href="#${pre()}media-${x.id}" data-go="media-${x.id}">${icon.down} ${T(S.mdSeeAll).replace('{n}', m.n)} →</a>`;
}

function vTerms() {
  const M = D.terms;
  const pay = M.pay.map(([a, b, c, d]) => `<tr><th scope="row">${T(a)}</th><td data-l="${T(S.tmDep)}">${T(b)}</td><td data-l="${T(S.tmSecond)}">${T(c)}</td><td data-l="${T(S.tmBal)}">${T(d)}</td></tr>`).join('');
  const can = M.cancel.map(([a, b, c]) => `<tr><th scope="row">${T(a)}</th><td data-l="${T(S.tmStd)}">${T(b)}</td><td data-l="${T(S.tmPeak)}">${T(c)}</td></tr>`).join('');
  const part = M.partner.map(([h, p], i) => `<li class="card"><span class="pn bb">${i + 1}</span><div><h3>${T(h)}</h3><p>${T(p)}</p></div></li>`).join('');
  return `
<section class="thero"><div class="box tmhero"><img src="img/hero-tea.webp" alt="" fetchpriority="high">
<div class="w"><p class="crumb"><button data-go="home">${T(S.home)}</button> / ${T(S.tmNav)}</p><p class="ey" style="color:#9CCBFB;margin-top:10px">${T(S.tmEy)}</p><h1 class="bb">${T(S.tmTitle)}</h1></div>
</div></section>
<div class="w terms">
<p class="intro">${T(M.intro)}</p>
<button class="btn ghost noprint" id="printBtn" style="margin-top:18px;width:auto">${icon.printer} ${T(S.print)}</button>

<h2 class="h3 bb"><span class="sn">5.1</span> ${T(S.tmPay)}</h2>
<div class="card tnote"><h3>${T(M.booking[0])}</h3><p>${T(M.booking[1])}</p></div>
<div class="card ttab"><table class="tt"><thead><tr><th>${T(S.tmType)}</th><th>${T(S.tmDep)}</th><th>${T(S.tmSecond)}</th><th>${T(S.tmBal)}</th></tr></thead><tbody>${pay}</tbody></table></div>
<ul class="tlist">${M.payNotes.map((n) => `<li>${T(n)}</li>`).join('')}</ul>

<h2 class="h3 bb"><span class="sn">5.2</span> ${T(S.tmCan)}</h2>
<div class="card ttab"><table class="tt can"><thead><tr><th>${T(S.tmNotice)}</th><th>${T(S.tmStd)}</th><th>${T(S.tmPeak)}</th></tr></thead><tbody>${can}</tbody></table></div>
<p class="note">${T(M.cancelNote)}</p>

<h2 class="h3 bb"><span class="sn">5.3</span> ${T(S.tmPart)}</h2>
<ol class="plist">${part}</ol>
</div>`;
}

function footer() {
  return `<div class="w grid">
<div><img src="img/logo-white.png" alt="Deima Travels" width="499" height="160" style="height:54px;width:auto"><p>${T(S.fAbout)}</p></div>
<div><b>${T(S.tours)}</b><p>${D.tours.map((x) => `<a href="#${pre()}tour-${x.id}" data-tour="${x.id}" style="color:rgba(255,255,255,.8);text-decoration:none">${T(x.theme)}</a>`).join('<br>')}</p></div>
<div><b>${T(S.fLic)}</b><p>${T(S.fLic2)}<br>${T(S.fLic3)}<br><a href="#${pre()}terms" data-go="terms" style="color:#7CC4FA">${T(S.tmTitle)}</a></p></div>
<div><b>${T(S.ctEy)}</b><p><a href="mailto:inboundtravel@deimagroup.com">inboundtravel@deimagroup.com</a><br><a href="tel:+94112366966" style="color:rgba(255,255,255,.8)">+94 112 366 966</a><br><a href="tel:+94713321321" style="color:rgba(255,255,255,.8)">+94 713 321 321</a><br>No. 483 1/1 Galle Road, Colombo 03</p></div>
<div class="fqr"><img src="img/qr/${lang === 'en' ? 'home' : lang}.png" alt="QR code" width="104" height="104"><p>${T(S.qrHome)}</p></div>
</div><div class="w bot">© ${new Date().getFullYear()} Deima Travels &amp; Tours · ${T(S.fTag)}</div>`;
}

/* ---------- routing: #[ko-|ja-]view ---------- */
function pre() { return lang === 'en' ? '' : lang + '-'; }
function parse() {
  let h = (location.hash || '').slice(1), l = null;
  const m = h.match(/^(en|ko|ja|da|he)(?:-|$)(.*)$/);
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

/* Danish/Hebrew text and the builder's translations load only when a page needs them */
const loaded = {};
function loadJs(src) { return loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); })); }
function needLang(l) {
  const v = (document.querySelector('script[src^="app.js"]') || {}).src || '', q = v.includes('?') ? v.slice(v.indexOf('?')) : '';
  const wait = [];
  if (IX[l] >= 3 && !window.DT_XL) wait.push(loadJs('i18n-xl.js' + q));
  if (l !== 'en' && !window.DTB_XL) wait.push(loadJs('i18n-builder.js' + q));
  if (!wait.length) return false;
  if (IX[l] >= 3 && !window.DT_XL) { document.getElementById('app').style.opacity = '0'; }
  Promise.all(wait).catch(() => null).then(() => { document.getElementById('app').style.opacity = ''; render(false); });
  return !!(IX[l] >= 3 && !window.DT_XL);
}
const app = document.getElementById('app');
function render(scrollTop) {
  const r = parse();
  lang = r.l || savedLang() || guess();
  if (!LANGS.includes(lang)) lang = 'en';
  view = r.v;
  if (needLang(lang)) return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  let html, title = 'Deima Travels Partners';
  if (view.startsWith('tour-') && tour(view.slice(5))) { const x = tour(view.slice(5)); html = vTour(x); title = t(x.name) + ' · Deima Travels'; }
  else if (view === 'media' || view.startsWith('media-')) { html = vMedia(view.slice(6)); title = t(S.mdH) + ' · Deima Travels'; }
  else if (view === 'mice') { html = vMice(); title = t(S.mcEy) + ' · Deima Travels'; }
  else if (view === 'terms') { html = vTerms(); title = t(S.tmTitle) + ' · Deima Travels'; }
  else { view = 'home'; html = vHome(); }
  app.innerHTML = html;
  document.title = title;
  document.getElementById('foot').innerHTML = footer();
  chrome();
  if (scrollTop) window.scrollTo(0, 0);
  clearTimeout(galTimer);
  if (view === 'home') { carousel(); galleryInit(); }
  document.body.classList.toggle('home', view === 'home');
  if (window.DTmotion) window.DTmotion.init(view);
  if (window.DTisland) { if (view === 'home') window.DTisland.mount(D, D.tours.find((x) => !x.abroad)); else window.DTisland.unmount(); }
  if (view === 'mice') rfpInit();
  if (view.startsWith('media')) {
    const bx = document.getElementById('mbox'), im = document.getElementById('mimg'), dl = document.getElementById('mdl');
    document.querySelectorAll('.mview').forEach((b) => b.addEventListener('click', () => { im.src = b.dataset.full; im.alt = b.querySelector('img').alt; dl.href = b.dataset.full; dl.setAttribute('download', b.dataset.full.split('/').pop()); try { bx.showModal(); } catch (err) { bx.setAttribute('open', ''); } }));
    bx.addEventListener('click', (e) => { if (e.target === bx) bx.close(); });
  }
  if (view === 'terms') { const pb = document.getElementById('printBtn'); if (pb) pb.onclick = () => { try { window.print(); } catch (err) { /* printing blocked */ } }; }
  if (view.startsWith('tour-')) {
    calcInit();
    const pb = document.getElementById('printBtn'), wl = document.getElementById('wl'), wn = document.getElementById('wln'), ww = document.getElementById('wlnw');
    wl.onchange = () => { ww.hidden = !wl.checked; };
    pb.onclick = () => {
      document.body.classList.toggle('wl', wl.checked);
      document.getElementById('pwl').textContent = wl.checked ? wn.value.trim() : '';
      try { window.print(); } catch (err) { /* printing blocked in this frame */ }
    };
  }
}
function guess() {
  const n = (navigator.language || 'en').toLowerCase();
  return n.startsWith('ko') ? 'ko' : n.startsWith('ja') ? 'ja' : n.startsWith('da') ? 'da' : (n.startsWith('he') || n.startsWith('iw')) ? 'he' : 'en';
}

function chrome() {
  const nav = document.getElementById('nav');
  const items = [['tours', S.tours], ['compare', S.compare], ['services', S.services], ['mice', S.mcNav], ['media', S.mdNav], ['terms', S.tmNav], ['contact', S.ctNav]];
  nav.innerHTML = items.map(([k, s]) => `<button data-nav="${k}" class="${k === 'contact' ? 'navct ' : ''}${(k === 'home' && view === 'home') || (k === 'tours' && view.startsWith('tour-')) || (k === 'terms' && view === 'terms') || (k === 'mice' && view === 'mice') || (k === 'media' && view.startsWith('media')) ? 'on' : ''}">${T(s)}</button>`).join('');
  document.querySelectorAll('.lang [data-lang]').forEach((b) => { b.classList.toggle('on', b.dataset.lang === lang); b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false'); });
  const lc = document.getElementById('lcur'); if (lc) lc.querySelector('b').textContent = LNAME[lang][0];
}

function scrollToId(id) {
  if (id === 'compare') { const cd = document.getElementById('cmpd'); if (cd) cd.open = true; }
  const go = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  if (view !== 'home' && !document.getElementById(id)) { setHash('home'); requestAnimationFrame(go); } else go();
}

function carousel() {
  const tr = document.getElementById('track'); if (!tr) return;
  const land = D.tours.filter((x) => !x.abroad);
  let cur = 0;
  const show = (i) => {
    cur = (i + land.length) % land.length; const x = land[cur];
    document.getElementById('cnt').textContent = String(cur + 1).padStart(2, '0');
    document.getElementById('nowImg').src = x.img; document.getElementById('nowName').textContent = t(x.name);
    document.getElementById('nowPrice').innerHTML = priceTag(x);
    document.getElementById('stage').dataset.cur = x.id;
    window.dispatchEvent(new CustomEvent('dt-route', { detail: x }));
  };
  const step = (d) => {
    const s = tr.querySelector('.slide');
    if (s && tr.offsetParent && getComputedStyle(tr).overflowX !== 'visible' && tr.scrollWidth > tr.clientWidth + 4 && !document.getElementById('stage').classList.contains('is3d')) tr.scrollBy({ left: d * (s.offsetWidth + 14), behavior: 'smooth' });
    else show(cur + d);
  };
  document.getElementById('pv').onclick = () => step(-1);
  document.getElementById('nx').onclick = () => step(1);
  tr.addEventListener('scroll', () => { const s = tr.querySelector('.slide'); if (!s) return; const i = Math.round(tr.scrollLeft / (s.offsetWidth + 14)); if (i !== cur) show(Math.min(i, land.length - 1)); }, { passive: true });
  tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } });
  show(0);
  /* tour tabs */
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const pick = (b, focus) => { tabs.forEach((x) => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById('tp-' + x.dataset.tab).hidden = !on; }); if (focus) b.focus(); if (window.DTmotion) window.DTmotion.refresh(); };
  tabs.forEach((b, i) => { b.onclick = () => pick(b); b.onkeydown = (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } }; });
  const cd = document.getElementById('cmpd'); if (cd && matchMedia('(min-width: 900px)').matches) cd.open = true;
}

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const cb = e.target.closest('[data-cert]');
  if (cb) { const c = D.certs[+cb.dataset.cert]; const d = document.getElementById('certbox'); const im = document.getElementById('certimg'); im.src = c.img; im.alt = t(c.title); try { d.showModal(); } catch (err) { d.setAttribute('open', ''); } return; }
  const bb = e.target.closest('[data-build]');
  if (bb && window.DeimaTrip) { e.preventDefault(); const x = bb.dataset.build ? tour(bb.dataset.build) : null; window.DeimaTrip.open(x ? { stops: stopsOf(x), nights: parseInt((durOf(x)[0].match(/\d+/g) || [])[1] || '6', 10) } : {}); return; }
  const el = e.target.closest('[data-tour],[data-go],[data-nav],[data-scroll],[data-lang]');
  if (!el) return;
  const nav = document.getElementById('nav');
  if (el.dataset.lang) { lang = el.dataset.lang; keepLang(); langMenu(false); setHashKeep(); return; }
  e.preventDefault();
  nav.classList.remove('open'); document.getElementById('menu').setAttribute('aria-expanded', 'false');
  if (el.dataset.tour) setHash('tour-' + el.dataset.tour);
  else if (el.dataset.go) { setHash(el.dataset.go); if (el.dataset.then) requestAnimationFrame(() => scrollToId(el.dataset.then)); }
  else if (el.dataset.scroll) scrollToId(el.dataset.scroll);
  else if (el.dataset.nav) { const k = el.dataset.nav; if (k === 'home' || k === 'terms' || k === 'mice' || k === 'media') { setHash(k); } else scrollToId(k); }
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
window.addEventListener('afterprint', () => document.body.classList.remove('wl'));
const FB = {}; D.tours.forEach((x) => { if ('fbImg' in x) { FB[x.img] = x.fbImg; FB[x.hero] = x.fbHero; } });
document.addEventListener('error', (e) => { const im = e.target; if (im.tagName === 'IMG' && !im.dataset.fb && im.getAttribute('src') in FB) { im.dataset.fb = 1; if (FB[im.getAttribute('src')]) im.src = FB[im.getAttribute('src')]; else im.style.visibility = 'hidden'; } }, true);
window.addEventListener('hashchange', () => render(true));
window.addEventListener('popstate', () => render(true));
window.addEventListener('scroll', () => document.getElementById('top').classList.toggle('s', scrollY > 10), { passive: true });
/* language menu */
function langMenu(open) {
  const b = document.getElementById('lcur'), m = document.getElementById('lmenu'); if (!b || !m) return;
  m.hidden = !open; b.setAttribute('aria-expanded', open);
  if (open) (m.querySelector('.on') || m.querySelector('button')).focus();
}
document.getElementById('lcur').addEventListener('click', (e) => { e.stopPropagation(); langMenu(document.getElementById('lmenu').hidden); });
document.addEventListener('click', (e) => { if (!e.target.closest('.lang')) langMenu(false); });
document.getElementById('lmenu').addEventListener('keydown', (e) => {
  const bs = [...e.currentTarget.querySelectorAll('button')], i = bs.indexOf(document.activeElement);
  if (e.key === 'Escape') { langMenu(false); document.getElementById('lcur').focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); bs[(i + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length].focus(); }
});
render(false);
window.DTP = (name) => t(D.places[name] || [name]);
}
