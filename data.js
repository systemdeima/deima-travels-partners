/* Deima Travels partner site: all tour content and interface text.
   Every text is [English, Korean, Japanese]. Source: Deima Travels itinerary PDFs (6N/7D series). */
window.DT = {
  pdfs: false,

  /* Customer gallery (watermarked, 800x800). Caption: [English, Korean, Japanese] */
  gallery: [
    [7, ['Sigiriya', '시기리야', 'シーギリヤ']], [3, ['Ella', '엘라', 'エッラ']], [19, ['Madu River', '마두 강', 'マドゥ川']],
    [12, ['Mirissa', '미리사', 'ミリッサ']], [9, ['Habarana safari', '하바라나 사파리', 'ハバラナ・サファリ']], [1, ['Student group', '학생 단체', '学生グループ']], [24, ['Jeep safari', '지프 사파리', 'ジープ・サファリ']],
    [6, ['Dambulla', '담불라', 'ダンブッラ']], [21, ['Dambulla', '담불라', 'ダンブッラ']], [16, ['Airport welcome', '공항 환영', '空港でのお出迎え']], [17, ['River safari', '리버 사파리', 'リバーサファリ']],
    [4, ['Habarana', '하바라나', 'ハバラナ']], [5, ['Hill country', '고원 지대', '高原地帯']], [22, ['Hill country railway', '고원 철도역', '高原の鉄道駅']], [11, ['Lakeside lodge', '호숫가 롯지', '湖畔のロッジ']], [20, ['Café stop', '카페 휴식', 'カフェでひと休み']],
    [8, ['Habarana safari', '하바라나 사파리', 'ハバラナ・サファリ']], [10, ['Boat ride', '보트 투어', 'ボートツアー']], [2, ['Family keepsakes', '가족 여행 기념품', '家族の旅の記念品']],
    [18, ['Airport welcome', '공항 환영', '空港でのお出迎え']], [13, ['Bangkok', '방콕', 'バンコク']], [14, ['Bangkok', '방콕', 'バンコク']], [15, ['Pattaya', '파타야', 'パタヤ']], [23, ['Bangkok river cruise', '방콕 리버 크루즈', 'バンコク・リバークルーズ']]
  ],
  /* Partner booking terms (from Deima's "Terms and conditions" PDF, Section 5). [English, Korean, Japanese] */
  terms: {
    intro: ['These B2B Trading Terms & Conditions govern all FIT and group bookings placed by partner Korean travel agencies with Deima Travels & Tours (Pvt) Ltd, Colombo, Sri Lanka.',
      '본 B2B 거래 약관은 한국 파트너 여행사가 Deima Travels & Tours (Pvt) Ltd(스리랑카 콜롬보)에 의뢰하는 모든 FIT 및 단체 예약에 적용됩니다.',
      '本B2B取引規約は、韓国の提携旅行会社がDeima Travels & Tours (Pvt) Ltd（スリランカ・コロンボ）に依頼するすべてのFITおよび団体予約に適用されます。'],
    booking: [['Booking submission & confirmation', '예약 접수 및 확정', '予約の申し込みと確定'],
      ['All reservation requests must be submitted in writing by email, with full passenger names (as in the passport), flight details, rooming list and any special dietary or guide requests. Deima Travels & Tours issues a written confirmation and pro-forma invoice within 24–48 business hours.',
       '모든 예약 요청은 여권상 성명, 항공편 정보, 객실 배정표(rooming list), 식사·가이드 관련 특별 요청을 포함하여 이메일로 서면 제출해야 합니다. Deima Travels & Tours는 영업일 기준 24~48시간 이내에 서면 확정서와 견적 송장(pro-forma invoice)을 발행합니다.',
       'すべての予約依頼は、パスポート表記のフルネーム、フライト情報、ルーミングリスト、食事・ガイドに関する特別なご要望を添えて、メールにて書面でお送りください。Deima Travels & Toursは営業時間で24〜48時間以内に、書面の確認書とプロフォーマ・インボイスを発行します。']],
    pay: [
      [['FIT · 2–9 guests', 'FIT · 2~9명', 'FIT · 2〜9名'],
       ['30% non-refundable, within 7 days of booking confirmation (secures hotel allotments and train tickets)', '예약 확정 후 7일 이내 30% (환불 불가, 호텔 객실과 기차표 확보용)', '予約確定後7日以内に30%（返金不可。ホテル客室と列車の確保のため）'],
       ['—', '—', '—'],
       ['70% no later than 21 days before arrival', '잔금 70%: 도착 21일 전까지', '残金70%：到着21日前まで']],
      [['Groups · 10–20+ guests', '단체 · 10~20명 이상', '団体 · 10〜20名以上'],
       ['25% on confirmation, at least 45 days before arrival (blocks group room inventory)', '확정 시 25% (도착 최소 45일 전, 단체 객실 블록 확보용)', '確定時に25%（到着の45日前まで。団体客室の確保のため）'],
       ['25% due 30 days before arrival, with the final rooming list', '2차 25%: 도착 30일 전, 최종 객실 배정표와 함께', '第2回25%：到着30日前、最終ルーミングリストと同時'],
       ['50% due 14 days before arrival', '잔금 50%: 도착 14일 전', '残金50%：到着14日前']],
      [['Peak season (15 Dec – 15 Jan) and Kandy Esala Perahera', '성수기 (12월 15일~1월 15일) 및 캔디 에살라 페라헤라', 'ピークシーズン（12月15日〜1月15日）・キャンディのエサラ・ペラヘラ'],
       ['50% on confirmation', '확정 시 50%', '確定時に50%'],
       ['—', '—', '—'],
       ['Full payment 35 days before arrival', '도착 35일 전 전액 결제', '到着35日前までに全額']]
    ],
    payNotes: [
      ['Scenic Highland Train tickets require passport copies 35 days in advance.', '고원 산악 열차 승차권은 도착 35일 전까지 여권 사본이 필요합니다.', '高原の絶景列車の乗車券には、到着35日前までにパスポートのコピーが必要です。'],
      ['All payments are settled in USD by Telegraphic Transfer (TT) to Deima Travels & Tours’ corporate USD account in Sri Lanka. All outward and intermediary bank charges are borne by the remitting agency (OUR instruction), so the net invoiced USD amount is received in full.', '모든 결제는 미화(USD)로 Deima Travels & Tours의 스리랑카 법인 USD 계좌에 전신 송금(TT)합니다. 송금 및 중개 은행 수수료는 모두 송금하는 여행사가 부담(OUR 조건)하여, 청구된 USD 금액 전액이 입금되도록 해야 합니다.', 'すべてのお支払いは米ドル（USD）で、Deima Travels & Toursのスリランカ法人USD口座へ電信送金（TT）してください。送金・中継銀行の手数料はすべて送金する旅行会社のご負担（OUR条件）とし、請求額のUSD全額が着金するようにしてください。']
    ],
    cancel: [
      [['31 days or more before arrival', '도착 31일 전 이상', '到着31日以上前'], ['Free of charge*', '무료 취소*', '無料*'], ['25%', '25%', '25%']],
      [['21–30 days', '21~30일 전', '21〜30日前'], ['25%', '25%', '25%'], ['50%', '50%', '50%']],
      [['14–20 days', '14~20일 전', '14〜20日前'], ['50%', '50%', '50%'], ['75%', '75%', '75%']],
      [['8–13 days', '8~13일 전', '8〜13日前'], ['75%', '75%', '75%'], ['100% (non-refundable)', '100% (환불 불가)', '100%（返金不可）']],
      [['7 days or less, or no-show', '7일 이내 또는 노쇼', '7日以内・ノーショー'], ['100% (non-refundable)', '100% (환불 불가)', '100%（返金不可）'], ['100% (non-refundable)', '100% (환불 불가)', '100%（返金不可）']]
    ],
    cancelNote: ['Charges are a percentage of the total tour cost. * Administration and train ticket fees still apply.', '취소 수수료는 총 지상비 기준 비율입니다. * 행정비와 기차표 실비는 부과됩니다.', 'キャンセル料はツアー総額に対する割合です。* 事務手数料と列車料金は発生します。'],
    partner: [
      [['Net rate confidentiality & markup autonomy', '넷 요금 기밀 유지 및 마크업 자율권', 'ネット料金の機密保持とマークアップの自由'],
       ['All rates in the tariff are strictly confidential B2B net rates, exclusively for contracted Korean travel agencies. Partner agencies are free to set their own retail and B2B2C markups in South Korea, provided Deima Travels & Tours’ net tariffs are not published on public B2C websites.', '요금표의 모든 요금은 계약된 한국 여행사 전용 B2B 넷 요금으로 엄격히 기밀입니다. 파트너 여행사는 Deima Travels & Tours의 넷 요금을 일반 소비자(B2C) 웹사이트에 공개하지 않는 조건으로, 한국 내 판매가와 마크업을 자유롭게 정할 수 있습니다.', '料金表の料金はすべて、契約した韓国の旅行会社専用のB2Bネット料金であり、厳重に機密扱いとなります。提携旅行会社は、Deima Travels & Toursのネット料金を一般消費者向け（B2C）ウェブサイトに掲載しないことを条件に、韓国での販売価格・マークアップを自由に設定できます。']],
      [['Quality assurance & ground SLA', '품질 보증 및 현지 서비스 수준(SLA)', '品質保証と現地サービスレベル（SLA）'],
       ['Deima Travels & Tours guarantees SLTDA-registered vehicles, vetted 4-star and 5-star accommodation, and 24/7 bilingual operational emergency support in Colombo. In the rare event of hotel overbooking or weather disruption, an equivalent or higher-category property is secured at no extra cost.', 'Deima Travels & Tours는 스리랑카 관광개발청(SLTDA) 등록 차량, 검증된 4성급·5성급 숙소, 콜롬보의 24시간 2개 국어 긴급 운영 지원을 보장합니다. 드물게 호텔 초과 예약이나 기상 문제가 생기면 추가 비용 없이 동급 이상의 숙소를 확보합니다.', 'Deima Travels & Toursは、スリランカ観光開発局（SLTDA）登録車両、厳選した4つ星・5つ星の宿泊施設、コロンボでの24時間・2か国語の緊急運営サポートを保証します。万一ホテルのオーバーブッキングや悪天候が発生した場合は、追加料金なしで同等以上のクラスの宿泊施設を手配します。']],
      [['Volume rebates & series allotment incentives', '볼륨 리베이트 및 시리즈 블록 인센티브', 'ボリュームリベートとシリーズ枠の特典'],
       ['Partners sending 100 or more passengers per calendar year qualify for tiered annual volume rebates (a 2%–4% credit note on net ground billing), priority allocation of Korean-speaking guides, and blocked seasonal hotel allotments without upfront release penalties.', '연간 100명 이상을 송객하는 파트너는 연간 단계별 볼륨 리베이트(지상비 넷 청구액의 2~4% 크레딧 노트), 한국어 가이드 우선 배정, 사전 해제 위약금 없는 시즌별 호텔 블록 객실을 받을 수 있습니다.', '年間100名以上を送客するパートナーは、年間の段階的ボリュームリベート（現地手配ネット請求額の2〜4%のクレジットノート）、韓国語ガイドの優先手配、事前リリースのペナルティなしのシーズン別ホテル客室ブロックの対象となります。']],
      [['Co-marketing & FAM tour support', '공동 마케팅 및 팸투어 지원', '共同マーケティングとファムトリップ支援'],
       ['Deima Travels & Tours provides high-resolution photo and video libraries, Korean itinerary brochures, and subsidised familiarisation (FAM) trips for product managers and sales executives of active Korean partner agencies.', 'Deima Travels & Tours는 고해상도 사진·영상 자료, 한국어 일정 브로셔, 그리고 활동 중인 한국 파트너 여행사의 상품 기획자와 영업 담당자를 위한 지원형 팸투어(FAM trip)를 제공합니다.', 'Deima Travels & Toursは、高解像度の写真・動画素材、韓国語の行程パンフレット、稼働中の韓国提携旅行会社の商品企画・営業担当者向けの補助付きファムトリップを提供します。']],
      [['Liability, insurance & force majeure', '책임, 보험 및 불가항력', '責任・保険・不可抗力'],
       ['All passengers must hold comprehensive international travel and medical insurance before arriving in Sri Lanka. Neither party is liable for delays, itinerary changes or cancellations caused by force majeure (natural disasters, extreme weather, civil unrest, airline schedule changes or government directives), though Deima will actively help to minimise supplier penalties.', '모든 여행객은 스리랑카 도착 전에 종합 해외여행·의료 보험에 가입해야 합니다. 불가항력(자연재해, 극한 기상, 사회 불안, 항공 일정 변경, 정부 지침)으로 인한 지연, 일정 변경 또는 취소에 대해서는 양측 모두 책임을 지지 않으며, Deima는 공급업체 위약금을 최소화하도록 적극 지원합니다.', 'すべての旅行者は、スリランカ到着前に包括的な海外旅行・医療保険に加入している必要があります。不可抗力（自然災害、異常気象、社会不安、航空会社のスケジュール変更、政府の指示）による遅延、行程変更、キャンセルについては双方とも責任を負いませんが、Deimaはサプライヤーのペナルティを最小限に抑えるよう積極的に支援します。']],
      [['Governing law & dispute resolution', '준거법 및 분쟁 해결', '準拠法と紛争解決'],
       ['This cooperation framework is governed by the laws of the Democratic Socialist Republic of Sri Lanka. Both parties agree to resolve any operational or billing discrepancies amicably through good-faith executive consultation within 14 days.', '본 협력 체계는 스리랑카 민주사회주의공화국 법률을 따릅니다. 양측은 운영 또는 정산 관련 이견을 14일 이내에 경영진 간 성실한 협의를 통해 원만히 해결하기로 합의합니다.', '本協力の枠組みはスリランカ民主社会主義共和国の法律に準拠します。双方は、運営や請求に関する相違を、14日以内に経営陣による誠実な協議を通じて円満に解決することに合意します。']]
    ]
  },
  transport: [[2, 860, ['Sedan',  '세단',  'セダン']], [4, 960, ['Flat-roof van',  '밴 (플랫 루프)',  'バン（標準ルーフ）']], [6, 1100, ['High-roof van',  '밴 (하이 루프)',  'バン（ハイルーフ）']], [8, 1200, ['High-roof van',  '밴 (하이 루프)',  'バン（ハイルーフ）']], [10, 1340, ['Mini coach',  '미니 버스',  'マイクロバス']]],
  busPP: 120,
  /* Promotional photo library: media/<tour>/deima-<tour>-NN.jpg, thumbnails in t/, one ZIP per tour */
  media: {'culture': {'n': 30, 'mb': 4.2}, 'tea': {'n': 11, 'mb': 1.9}, 'rail': {'n': 8, 'mb': 0.8}, 'beach': {'n': 13, 'mb': 1.6}, 'wildlife': {'n': 22, 'mb': 1.4}, 'culinary': {'n': 17, 'mb': 2.4}, 'ayurveda': {'n': 10, 'mb': 1.3}, 'adventure': {'n': 25, 'mb': 3.7}},
  /* Free Unsplash photos (Unsplash License), loaded from images.unsplash.com: [photo id, photographer, subject] */
  stock: {"golf": [["photo-1708668118602-51d15fc1b09a", "Tra Tran", "Golf course in the hills"], ["photo-1535132011086-b8818f016104", "Courtney Cook", "Golf swing with mountain view"], ["photo-1639350059346-6dbe5a612c86", "Freysteinn G. Jonsson", "Golf course from the air"], ["photo-1699394426296-9c549c27fcaf", "Cristina Anne Costello", "Long fairway"], ["photo-1605144884288-49eb7f9bb447", "Welcome", "Golf course and water from the air"], ["photo-1730372645289-a1b54da81e98", "Frederik Rosar", "Golfer on a seaside course"], ["photo-1708906442086-9727ce7b804e", "César Badilla Miranda", "Golfer on a tropical course"], ["https://images.pexels.com/photos/4652247/pexels-photo-4652247.jpeg", "Pexels", "Golfer with mountains and palm trees"], ["https://images.pexels.com/photos/2891910/pexels-photo-2891910.jpeg", "Pexels", "Golfer on a hillside course"]], "hill": [["photo-1760532511219-c8b7566f90af", "Erik Esly", "misty tea"], ["photo-1559038300-07cb5d6c3d27", "Egle Sidaraviciute", "tea plantation"], ["photo-1619974643633-12acfdcedd16", "Subodha Karunarathne", "Nuwara Eliya lake"], ["photo-1704797389261-1876ba24d529", "Matt Dany", "Nine Arches train"], ["photo-1550679193-d8ec2f2c3a25", "Mariana Proença", "Nine Arches train"], ["photo-1642095012223-65ee6d570974", "Promodhya Abeysekara", "Temple of the Tooth"]], "south": [["photo-1643896093807-15842d79b128", "anistanwatt", "Galle Fort"], ["photo-1743614887671-92c9f274cd7d", "Zoshua Colah", "Galle Fort ramparts"]], "triangle": [["photo-1704797390901-e1d20bd46647", "Matt Dany", "Sigiriya rock"], ["photo-1627895457805-c7bf42cb9873", "Jannes Jacobs", "Sigiriya rock"], ["photo-1642095012223-65ee6d570974", "Promodhya Abeysekara", "Temple of the Tooth"]], "lkmv": [["photo-1720530522502-df0adff8143b", "Mike Swigunski", "Maldives resort aerial"], ["photo-1602217401731-1b9d5c2384f7", "Upgraded Points", "Maldives overwater walkway"], ["photo-1633503750131-068cee6ef258", "Nabit Photos", "Maldives couple in water"], ["photo-1627895457805-c7bf42cb9873", "Jannes Jacobs", "Sigiriya rock"], ["photo-1642095012223-65ee6d570974", "Promodhya Abeysekara", "Temple of the Tooth"]]},
  guideFee: 150,
  map: {
    outline: 'M79.7,19.2 L86.9,28.6 L87.5,29.4 L88.7,30.5 L93.7,35.8 L112.7,50.4 L114.1,51.3 L114.6,51.6 L116.6,52.6 L118.5,53.8 L119.9,54.8 L122.4,56.8 L123.3,57.5 L128.2,62.5 L133.7,68.0 L137.3,71.9 L137.7,72.3 L140.2,75.7 L142.4,79.5 L142.9,80.5 L152.0,100.0 L151.8,106.8 L151.3,107.0 L150.9,107.3 L149.9,109.6 L149.9,110.2 L150.1,110.8 L150.8,111.6 L151.2,111.9 L151.8,112.1 L152.4,112.2 L152.9,112.0 L155.0,111.0 L155.5,110.7 L156.0,109.8 L162.5,113.7 L177.8,132.6 L184.0,141.5 L184.9,142.9 L185.1,143.4 L187.4,153.6 L187.4,154.2 L187.2,154.9 L186.8,155.2 L186.3,155.4 L185.6,155.5 L184.9,155.4 L184.5,155.1 L184.7,153.0 L184.5,152.4 L184.2,152.0 L183.7,151.7 L183.0,151.6 L182.4,151.7 L176.2,156.1 L175.4,156.9 L173.8,159.0 L173.9,159.5 L174.6,160.3 L175.1,160.6 L183.7,163.6 L187.5,164.4 L188.7,164.6 L189.3,164.5 L190.3,163.9 L190.7,163.5 L191.6,162.1 L191.8,161.6 L191.8,160.8 L191.6,160.3 L191.3,159.8 L191.4,159.3 L194.7,157.3 L195.3,157.2 L196.0,157.3 L198.6,160.1 L199.3,160.9 L199.5,161.5 L202.2,172.2 L202.5,173.4 L206.0,192.3 L203.8,194.2 L203.4,193.9 L202.9,194.1 L202.6,198.1 L205.9,204.1 L206.2,204.5 L216.6,214.5 L227.0,233.8 L235.5,240.7 L236.7,241.8 L237.4,242.7 L238.0,244.3 L237.9,245.8 L235.1,247.3 L235.0,249.5 L237.3,252.9 L238.6,254.2 L240.0,254.3 L242.4,257.2 L244.4,261.8 L243.6,264.2 L242.7,268.7 L242.8,269.4 L243.8,273.6 L246.9,275.6 L248.6,275.9 L249.3,272.6 L249.9,272.4 L250.5,272.5 L250.8,272.9 L253.6,279.9 L255.4,285.7 L255.6,286.9 L256.2,290.2 L256.5,292.8 L256.2,306.0 L257.6,323.0 L257.5,324.4 L256.4,329.1 L252.9,343.0 L251.0,350.3 L248.3,357.6 L246.7,359.8 L245.9,360.5 L245.8,363.7 L245.8,364.5 L245.5,365.8 L245.1,366.8 L243.5,369.8 L237.6,379.3 L236.5,381.2 L234.0,384.1 L232.2,386.1 L226.8,390.2 L204.4,406.7 L195.2,412.7 L194.1,413.1 L165.6,422.6 L161.6,423.2 L158.6,423.9 L147.4,427.7 L140.7,430.0 L136.7,432.7 L135.3,434.0 L131.5,437.0 L126.6,439.0 L114.6,443.5 L114.1,443.5 L99.3,440.5 L81.3,435.5 L80.8,435.4 L76.3,433.7 L71.6,431.6 L69.8,430.7 L62.0,421.7 L58.6,416.0 L54.6,408.1 L51.9,398.7 L48.0,386.9 L46.2,376.7 L46.1,376.1 L44.2,371.2 L41.2,363.7 L38.4,356.7 L36.4,351.9 L34.2,347.3 L33.8,346.3 L33.2,342.5 L31.5,332.1 L31.5,331.5 L31.7,330.9 L32.8,328.9 L34.3,326.7 L34.3,325.3 L33.3,311.0 L30.9,302.8 L31.5,295.0 L31.2,291.9 L29.4,280.2 L29.1,278.9 L26.0,258.0 L26.7,257.4 L27.0,254.7 L27.2,251.7 L25.7,241.9 L22.3,227.3 L21.3,223.1 L20.8,222.0 L20.1,220.5 L19.4,218.9 L18.5,216.1 L18.1,214.9 L17.8,213.7 L17.2,210.6 L16.8,205.8 L16.2,193.4 L16.3,192.8 L17.4,190.2 L19.0,187.9 L21.9,185.3 L19.3,200.4 L19.2,201.0 L19.7,212.2 L19.8,212.9 L19.9,213.5 L20.2,214.0 L21.0,214.7 L21.7,215.5 L22.2,215.8 L23.4,216.2 L26.1,216.6 L27.6,216.6 L28.8,216.3 L29.4,216.1 L29.9,215.8 L30.6,215.0 L30.8,214.5 L30.8,213.1 L30.4,212.0 L29.1,210.2 L28.9,187.5 L34.6,156.3 L34.8,155.6 L35.1,155.2 L35.5,154.9 L38.0,153.6 L40.1,152.7 L43.1,145.1 L44.0,134.9 L44.0,133.4 L41.8,122.2 L40.3,112.0 L40.4,111.3 L40.9,111.0 L46.5,107.6 L48.6,106.6 L53.6,103.2 L54.5,102.6 L55.0,101.6 L56.6,97.7 L61.3,84.7 L61.8,82.7 L63.1,77.2 L63.0,76.5 L62.5,72.0 L62.2,71.5 L61.4,70.8 L60.3,70.3 L59.9,59.2 L64.4,57.7 L70.9,52.8 L70.3,51.2 L69.7,50.2 L68.9,49.5 L66.6,47.2 L64.3,45.7 L62.8,44.9 L59.0,42.5 L56.2,40.7 L55.3,40.0 L55.0,39.5 L55.2,39.1 L56.7,39.1 L59.3,39.6 L75.7,46.1 L79.9,49.5 L101.5,50.7 L103.8,51.5 L107.0,52.9 L108.7,53.6 L109.9,54.7 L110.9,55.3 L112.1,55.6 L116.4,56.1 L116.8,55.8 L116.6,55.2 L114.3,53.7 L108.6,50.4 L100.6,46.0 L96.9,45.3 L96.5,45.4 L94.3,45.9 L92.2,46.2 L91.8,46.1 L91.5,45.9 L86.0,43.4 L84.1,41.5 L82.4,40.2 L72.6,34.5 L71.1,33.7 L70.0,33.2 L69.4,33.1 L68.7,33.2 L68.2,33.4 L67.9,33.8 L67.8,34.5 L68.0,35.0 L69.0,36.3 L70.0,36.9 L71.1,38.0 L71.4,38.5 L71.4,39.2 L71.3,39.8 L71.0,40.2 L70.5,40.5 L69.8,40.5 L62.8,38.5 L52.2,33.6 L44.1,29.0 L43.5,28.7 L43.2,28.2 L42.8,27.2 L41.3,22.6 L41.3,19.7 L46.2,15.4 L47.1,14.8 L47.7,14.6 L51.3,14.4 L52.8,14.5 L62.0,16.2 L63.2,18.9 L64.5,19.9 L67.4,20.0 L71.1,22.0 L74.4,21.8 L75.2,22.6 L77.0,26.1 L79.7,28.1 L83.4,32.8 L83.8,33.1 L88.2,36.3 L89.6,37.3 L92.3,39.1 L92.9,39.4 L98.4,41.6 L98.3,41.1 L97.9,40.7 L79.5,25.3 L74.1,19.3 L71.8,19.8 L70.3,19.7 L66.9,18.5 L66.3,18.3 L65.0,17.4 L66.8,16.0 L66.8,15.6 L66.9,15.2 L67.1,15.0 L67.4,14.8 L67.8,14.7 L75.8,13.4 L76.4,13.4 L77.1,13.6 L77.4,13.9 L77.7,14.4 L77.8,15.1 L78.1,16.3 L78.5,17.4 L79.7,19.2Z',
    /* place: [longitude, latitude, label anchor, dx, dy] */
    places: {
      'Colombo': [79.861, 6.927, 'end', -8, 4], 'Anuradhapura': [80.403, 8.311, 'start', 8, 4], 'Sigiriya': [80.760, 7.957, 'start', 8, 4],
      'Dambulla': [80.649, 7.857, 'end', -8, 4], 'Matale': [80.623, 7.467, 'end', -8, 4], 'Kandy': [80.635, 7.291, 'end', -8, 4],
      'Knuckles': [80.800, 7.450, 'start', 8, 4], 'Kitulgala': [80.418, 6.991, 'end', -8, 4], 'Nuwara Eliya': [80.783, 6.970, 'start', 8, 5],
      'Horton Plains': [80.800, 6.800, 'end', -8, 4], 'Ella': [81.046, 6.867, 'start', 8, 2], 'Haputale': [80.958, 6.768, 'start', 8, 13],
      'Bentota': [79.996, 6.421, 'end', -8, 4], 'Galle': [80.217, 6.053, 'end', -8, 4], 'Mirissa': [80.457, 5.948, 'middle', 0, 18],
      'Southern Coast': [80.430, 5.970, 'middle', 0, 20], 'Tangalle': [80.797, 6.024, 'start', 8, 12], 'Yala Coast': [81.300, 6.280, 'start', 8, 4], 'Wilpattu': [80.02, 8.45, 'start', 8, 4], 'Udawalawe': [80.88, 6.47, 'end', -8, 4], 'Yala': [81.3, 6.28, 'start', 8, 4], 'Sinharaja': [80.45, 6.4, 'end', -8, 4], 'Negombo': [79.84, 7.21, 'end', -8, 4], 'Polonnaruwa': [81.0, 7.94, 'start', 8, 4], 'Hambantota': [81.12, 6.12, 'end', -8, 4]
    }
  },

  places: {
    'Colombo': ['Colombo', '콜롬보', 'コロンボ'],
    'Anuradhapura': ['Anuradhapura', '아누라다푸라', 'アヌラーダプラ'],
    'Sigiriya': ['Sigiriya', '시기리야', 'シーギリヤ'],
    'Dambulla': ['Dambulla', '담불라', 'ダンブッラ'],
    'Kandy': ['Kandy', '캔디', 'キャンディ'],
    'Matale': ['Matale', '마탈레', 'マータレー'],
    'Nuwara Eliya': ['Nuwara Eliya', '누와라엘리야', 'ヌワラエリヤ'],
    'Horton Plains': ['Horton Plains', '호튼 플레인스', 'ホートン・プレインズ'],
    'Ella': ['Ella', '엘라', 'エッラ'],
    'Haputale': ['Haputale', '하푸탈레', 'ハプタレー'],
    'Mirissa': ['Mirissa', '미리사', 'ミリッサ'],
    'Galle': ['Galle', '갈레', 'ゴール'],
    'Bentota': ['Bentota', '벤토타', 'ベントタ'],
    'Tangalle': ['Tangalle', '탕갈레', 'タンガッラ'],
    'Yala Coast': ['Yala Coast', '얄라 해안', 'ヤーラ海岸'],
    'Wilpattu': ['Wilpattu', '윌파투', 'ウィルパットゥ'], 'Udawalawe': ['Udawalawe', '우다왈라웨', 'ウダワラウェ'], 'Yala': ['Yala', '얄라', 'ヤーラ'], 'Sinharaja': ['Sinharaja', '신하라자', 'シンハラジャ'], 'Negombo': ['Negombo', '네곰보', 'ネゴンボ'], 'Polonnaruwa': ['Polonnaruwa', '폴론나루와', 'ポロンナルワ'], 'Hambantota': ['Hambantota', '함반토타', 'ハンバントタ'], 'Bangkok': ['Bangkok', '방콕', 'バンコク'], 'Dubai': ['Dubai', '두바이', 'ドバイ'], 'Abu Dhabi': ['Abu Dhabi', '아부다비', 'アブダビ'], 'Maldives': ['Maldives', '몰디브', 'モルディブ'], 'Singapore': ['Singapore', '싱가포르', 'シンガポール'],
    'Kitulgala': ['Kitulgala', '키툴갈라', 'キトゥルガラ'],
    'Knuckles': ['Knuckles', '너클스', 'ナックルズ'],
    'Southern Coast': ['Southern Coast', '남부 해안', '南海岸']
  },


  certs: [
    {
      img: 'img/cert-caa.jpg', holder: 'Deima Travels & Tours',
      issuer: ['Civil Aviation Authority of Sri Lanka', '스리랑카 민간항공청', 'スリランカ民間航空局'],
      title: ['Air Transport Licence, Group B (passenger transport)', '항공 운송 면허 B그룹 (여객 운송)', '航空運送事業免許 グループB（旅客運送）'],
      rows: [
        [['Licence no.', '면허 번호', '免許番号'], ['B-209', 'B-209', 'B-209']],
        [['Valid until', '유효기간', '有効期限'], ['15 March 2027', '2027년 3월 15일', '2027年3月15日']],
        [['First issued', '최초 발급', '初回発行'], ['7 July 2016', '2016년 7월 7일', '2016年7月7日']]
      ]
    },
    {
      img: 'img/cert-incorporation.jpg', holder: 'Deima Travels and Tours (Pvt) Ltd',
      issuer: ['Registrar General of Companies, Sri Lanka', '스리랑카 회사등록청', 'スリランカ会社登記局'],
      title: ['Certificate of Incorporation', '법인 설립 증명서', '会社設立証明書'],
      rows: [
        [['Company no.', '회사 번호', '会社番号'], ['PV 00215901', 'PV 00215901', 'PV 00215901']],
        [['Incorporated', '설립일', '設立日'], ['27 September 2019', '2019년 9월 27일', '2019年9月27日']],
        [['Under', '근거 법령', '根拠法'], ['Companies Act No. 7 of 2007', '2007년 회사법 제7호', '2007年会社法第7号']]
      ]
    }
  ],

  common: {
    inc: [
      ['6 nights in the listed hotels or similar, on the stated meal basis', '명시된 호텔 또는 동급 호텔 6박 (명시된 식사 조건)', '記載ホテルまたは同等クラスで6泊（記載の食事条件）'],
      ['Luxury air-conditioned private vehicle', '에어컨 완비 고급 전용 차량', 'エアコン付き高級専用車'],
      ['English-speaking chauffeur', '영어 가능 전용 기사', '英語を話す専属ドライバー'],
      ['All current taxes', '현행 세금 일체', '現行の諸税'],
      ['Parking and highway tolls', '주차비 및 고속도로 통행료', '駐車料金・高速道路料金']
    ],
    exc: [
      ['Sri Lanka visa', '스리랑카 비자', 'スリランカのビザ'],
      ['International airfare and airport taxes', '국제선 항공권 및 공항세', '国際航空券・空港税'],
      ['Lunch and dinner unless stated in the itinerary', '일정에 명시되지 않은 점심·저녁 식사', '行程に記載のない昼食・夕食'],
      ['Camera and video fees at monuments', '유적지 카메라·비디오 촬영료', '遺跡でのカメラ・ビデオ撮影料'],
      ['Tips, laundry, bar and phone bills (tipping is expected)', '팁, 세탁, 바, 전화 요금 (팁은 관례입니다)', 'チップ、ランドリー、バー、電話代（チップは慣習です）'],
      ['Changes in published taxes, and any other expense', '공시 세금 변동 및 기타 개인 경비', '公示税率の変更、その他の個人的費用']
    ],
    tips: [
      ['Children under 5 travel free with a paying adult. The child rate applies only when sharing with one paying adult, and children must travel with an adult.', '만 5세 미만 아동은 요금을 내는 성인과 동반 시 무료입니다. 아동 요금은 성인 1명과 같은 객실을 쓸 때만 적용되며, 아동은 반드시 성인과 동반해야 합니다.', '5歳未満のお子さまは、料金を支払う大人と同伴の場合無料です。子ども料金は大人1名と同室の場合のみ適用され、お子さまは必ず大人と同伴してください。'],
      ['Vegetarian meals are available: please tell us at booking.', '채식 식사가 가능합니다. 예약 시 알려주세요.', 'ベジタリアンの食事に対応します。予約時にお知らせください。'],
      ['A passport valid on the day of travel is required. Airport pick-up is arranged from your flight details.', '여행일 기준 유효한 여권이 필요합니다. 공항 픽업은 항공편 정보에 맞춰 준비합니다.', '旅行日に有効なパスポートが必要です。空港送迎はフライト情報に合わせて手配します。'],
      ['Transfer times are approximate and depend on the time of day and traffic.', '이동 시간은 대략적이며 시간대와 교통 상황에 따라 달라집니다.', '移動時間は目安で、時間帯や交通状況により変わります。']
    ],
    free: [
      ['Welcome with orchid garlands on arrival', '도착 시 난초 화환 환영', '到着時の蘭の花輪でのお出迎え'],
      ['Meet-and-assist at the airport', '공항 미팅 및 수속 지원', '空港でのお出迎えとサポート'],
      ['500 ml mineral water per person per day', '1인 1일 생수 500ml 제공', 'お一人様1日500mlのミネラルウォーター']
    ]
  },

  tours: [
  {
    id: 'culture', pdf: 'pdf/Deima-Cultural-Heritage-7D6N.pdf',
    img: 'img/tour-culture.webp', hero: 'img/hero-culture.webp',
    rates: [540, 620], xpp: 250, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Culture', '문화', '文化'],
    name: ['Cultural Heritage Expedition', '문화유산 탐방', '文化遺産をめぐる旅'],
    blurb: ['Ancient capitals, the Lion Rock, cave temples and the Temple of the Tooth, finishing in colonial Galle.', '고대 왕도, 사자 바위, 석굴 사원과 불치사를 지나 콜로니얼 도시 갈레까지.', '古都、シーギリヤ・ロック、石窟寺院、仏歯寺をめぐり、コロニアルな港町ゴールへ。'],
    intro: ['Sri Lanka’s ancient capitals, sacred UNESCO World Heritage sites and architectural wonders in one week: from the sacred city of Anuradhapura to the rock fortress of Sigiriya, the cave temples of Dambulla, the Temple of the Tooth in Kandy, tea country and the colonial charm of Galle.', '스리랑카의 고대 왕도와 유네스코 세계유산, 건축의 걸작을 일주일에 담았습니다. 성스러운 도시 아누라다푸라에서 시기리야 바위 요새, 담불라 석굴 사원, 캔디의 불치사, 차 산지를 지나 갈레의 콜로니얼 풍경까지 이어집니다.', 'スリランカの古都、ユネスコ世界遺産、建築の傑作を1週間で。聖地アヌラーダプラからシーギリヤ・ロック、ダンブッラの石窟寺院、キャンディの仏歯寺、紅茶の高原を経て、ゴールのコロニアルな街並みへ。'],
    pace: ['Moderate', '보통', '標準'], best: ['First-time visitors', '첫 방문객', '初めての方'],
    key: ['5 UNESCO sites', '유네스코 유산 5곳', 'ユネスコ遺産5か所'],
    route: ['Colombo', 'Anuradhapura', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Mirissa', 'Colombo'],
    moments: ['Sigiriya climb, Dambulla caves, Kandyan dance, Galle Fort', '시기리야 등반, 담불라 석굴, 캔디 전통 무용, 갈레 요새', 'シーギリヤ登頂、ダンブッラ石窟、キャンディアンダンス、ゴール旧市街'],
    hotels: [['Anuradhapura', 'Golden Gate Ceylon Hotel', 'Rajarata Hotel'], ['Sigiriya', 'Camellia Resort & Spa', 'Jetwing Vil Uyana'], ['Kandy', 'Amaya Hills', 'Amaya Hills'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green City'], ['Mirissa', 'Mandara Resort', 'Mandara Resort'], ['Colombo', 'Fairway Colombo', 'Cinnamon Lakeside']],
    inc: [['Entrance fees: Anuradhapura, Sigiriya, Dambulla, Temple of the Tooth and Galle Fort', '입장료: 아누라다푸라, 시기리야, 담불라, 불치사, 갈레 요새', '入場料：アヌラーダプラ、シーギリヤ、ダンブッラ、仏歯寺、ゴール旧市街']],
    exc: [],
    tips: [['Cover shoulders and knees when visiting temples and sacred cities.', '사원과 성지 방문 시 어깨와 무릎을 가리는 복장이 필요합니다.', '寺院や聖地では肩と膝を覆う服装が必要です。'], ['Not wheelchair accessible.', '휠체어 이용이 어려운 일정입니다.', '車椅子でのご参加は難しい行程です。']],
    days: [
      [['Colombo → Anuradhapura', '콜롬보 → 아누라다푸라', 'コロンボ → アヌラーダプラ'], ['Drive to Sri Lanka’s first capital, with its towering stupas, ancient monasteries and the sacred Sri Maha Bodhi tree, then tour the ruins, reservoirs and carved stone pillars.', '스리랑카 최초의 왕도로 이동합니다. 거대한 불탑과 고대 사원, 성스러운 스리 마하 보디 나무를 만나고 유적과 저수지, 석주를 둘러봅니다.', 'スリランカ最初の都へ。巨大な仏塔や古代の僧院、聖なるスリー・マハー菩提樹を訪ね、遺跡や貯水池、石柱をめぐります。']],
      [['Anuradhapura → Sigiriya', '아누라다푸라 → 시기리야', 'アヌラーダプラ → シーギリヤ'], ['Climb the 5th-century Sigiriya Rock Fortress: the painted maidens, the Mirror Wall, the Lion’s Paws and the palace ruins on the summit with 360° views.', '5세기 시기리야 바위 요새에 오릅니다. 미녀 벽화, 거울 벽, 사자의 발, 정상의 왕궁 터와 360도 전망을 즐깁니다.', '5世紀のシーギリヤ・ロックに登ります。美女のフレスコ画、ミラーウォール、獅子の足、頂上の宮殿跡と360度の眺望。']],
      [['Sigiriya → Dambulla → Kandy', '시기리야 → 담불라 → 캔디', 'シーギリヤ → ダンブッラ → キャンディ'], ['The Dambulla Cave Temple, with over 150 Buddha statues, then the Temple of the Tooth Relic and an evening of Kandyan drumming and fire dancing.', '150개가 넘는 불상이 있는 담불라 석굴 사원을 거쳐 캔디의 불치사를 방문하고, 저녁에는 전통 북 공연과 불춤을 관람합니다.', '150体以上の仏像が並ぶダンブッラ石窟寺院を経て仏歯寺へ。夜はキャンディの太鼓と火の舞を鑑賞します。']],
      [['Kandy → Nuwara Eliya', '캔디 → 누와라엘리야', 'キャンディ → ヌワラエリヤ'], ['Kandy’s markets or the Peradeniya Botanical Gardens, then up past waterfalls to a working tea factory and cool “Little England”.', '캔디 시장이나 페라데니야 식물원을 둘러본 뒤, 폭포를 지나 차 공장을 방문하고 서늘한 ‘리틀 잉글랜드’에 도착합니다.', 'キャンディの市場やペラデニヤ植物園の後、滝を眺めながら紅茶工場へ。涼しい「リトル・イングランド」に到着します。']],
      [['Nuwara Eliya → Galle → Mirissa', '누와라엘리야 → 갈레 → 미리사', 'ヌワラエリヤ → ゴール → ミリッサ'], ['Down to the south coast for an afternoon in UNESCO-listed Galle Fort: ramparts, cobbled streets, the lighthouse and the stilt fishermen.', '남부 해안으로 내려가 유네스코 유산 갈레 요새에서 성벽, 돌길, 등대와 장대 낚시꾼을 만납니다.', '南海岸へ下り、世界遺産ゴール旧市街を散策。城壁、石畳、灯台、伝統の竿釣り漁を見学します。']],
      [['Mirissa → Colombo', '미리사 → 콜롬보', 'ミリッサ → コロンボ'], ['A slow morning on the coast, then a Colombo city tour: the Fort district, Pettah bazaar, Galle Face Green and Independence Square.', '해변에서 여유로운 아침을 보낸 뒤 콜롬보 시내 관광: 포트 지구, 페타 시장, 골페이스 그린, 독립 광장.', '海辺でゆっくり過ごした後、コロンボ市内観光。フォート地区、ペター・バザール、ゴール・フェイス・グリーン、独立記念広場。']],
      [['Colombo → departure', '콜롬보 → 출국', 'コロンボ → 出国'], ['A relaxed morning, then transfer to Bandaranaike International Airport.', '여유로운 아침 후 반다라나이케 국제공항으로 이동합니다.', 'ゆったりした朝の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'tea', lbl: { 'Nuwara Eliya': ['start', 8, -6] }, pdf: 'pdf/Deima-Ceylon-Tea-Country-7D6N.pdf',
    img: 'img/tour-tea.webp', hero: 'img/hero-tea.webp',
    rates: [635, 695], xpp: 285, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Tea country', '티 컨트리', '紅茶の里'],
    name: ['Ceylon Tea Country Expedition', '실론 티 컨트리', 'セイロンティーの里'],
    blurb: ['Tea factories, colonial high tea, the scenic train to Ella and Lipton’s Seat.', '홍차 공장, 콜로니얼 하이티, 엘라행 산악 열차와 립톤 시트.', '紅茶工場、コロニアルなハイティー、エッラへの絶景列車とリプトンズ・シート。'],
    intro: ['The heritage, misty landscapes and refined traditions of world-famous Ceylon tea: from Kandy, the cradle of tea, to the colonial hill station of Nuwara Eliya, the tea valleys of Ella and the plantations of Haputale, with tasting masterclasses and the famous highland train.', '세계적인 실론 티의 역사와 안개 낀 풍경, 품격 있는 전통을 만나는 여정입니다. 차의 발상지 캔디에서 콜로니얼 고원 도시 누와라엘리야, 엘라의 차 계곡, 하푸탈레의 다원까지 테이스팅 클래스와 유명한 산악 열차를 함께합니다.', '世界に名高いセイロンティーの歴史と、霧に包まれた景色、洗練された伝統をたどる旅。紅茶発祥の地キャンディから、コロニアルな高原の町ヌワラエリヤ、エッラの茶畑の谷、ハプタレーの農園へ。テイスティング講座と名物の高原列車も。'],
    pace: ['Easy to moderate', '쉬움~보통', 'やさしい〜標準'], best: ['Couples and slow travellers', '커플, 여유로운 여행객', 'ご夫婦・ゆったり旅派'],
    key: ['Scenic train ride', '산악 열차 탑승', '絶景列車に乗車'],
    route: ['Colombo', 'Kandy', 'Nuwara Eliya', 'Ella', 'Haputale', 'Colombo'],
    moments: ['Tea tasting, World’s End, Nanu Oya–Ella train, Nine Arches Bridge', '홍차 테이스팅, 월즈 엔드, 나누오야–엘라 열차, 나인 아치 브리지', '紅茶テイスティング、ワールズエンド、ナヌオヤ〜エッラ列車、ナインアーチ橋'],
    hotels: [['Kandy', 'Amaya Hills', 'Amaya Hills'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green City'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green City'], ['Ella', 'MOI Ella by DBI', 'Hide Ella'], ['Ella', 'MOI Ella by DBI', 'Hide Ella'], ['Colombo', 'Fairway Colombo', 'Cinnamon Lakeside']],
    inc: [['Reserved seats on the scenic train, Nanu Oya to Ella', '나누오야–엘라 산악 열차 지정석', 'ナヌオヤ〜エッラ間の絶景列車 指定席'], ['Entrance fees and guided tours: Ceylon Tea Museum or tea factory, Horton Plains and Lipton’s Seat', '입장료 및 가이드 투어: 실론 티 박물관 또는 차 공장, 호튼 플레인스, 립톤 시트', '入場料・ガイド付き見学：セイロン紅茶博物館または紅茶工場、ホートン・プレインズ、リプトンズ・シート']],
    exc: [['Colonial high tea, if not pre-booked', '사전 예약하지 않은 콜로니얼 하이티', '事前予約のないコロニアル・ハイティー']],
    tips: [['Bring warm layers for Nuwara Eliya, Horton Plains and the highlands.', '누와라엘리야, 호튼 플레인스 등 고원 지대를 위해 따뜻한 옷을 준비해 주세요.', 'ヌワラエリヤやホートン・プレインズなど高原用に暖かい服をご用意ください。'], ['Sturdy walking shoes for plantation walks and the Horton Plains trek.', '다원 산책과 호튼 플레인스 트레킹을 위해 튼튼한 신발이 필요합니다.', '茶園の散策とホートン・プレインズのトレッキングには歩きやすい靴が必要です。'], ['Train tickets depend on availability from Sri Lanka Railways at the time of booking.', '열차표는 예약 시점 스리랑카 철도청의 좌석 상황에 따릅니다.', '列車の切符は予約時のスリランカ鉄道の空席状況によります。']],
    days: [
      [['Colombo → Kandy', '콜롬보 → 캔디', 'コロンボ → キャンディ'], ['Visit the Ceylon Tea Museum or a historic estate near Kandy, with 19th-century machinery and the story of James Taylor, who planted the first commercial tea in 1867.', '캔디 인근의 실론 티 박물관 또는 역사적인 다원을 방문해 19세기 기계와 1867년 첫 상업 차밭을 만든 제임스 테일러의 이야기를 만납니다.', 'キャンディ近郊のセイロン紅茶博物館または歴史ある茶園へ。19世紀の機械と、1867年に初の商業茶園を開いたジェームス・テイラーの物語。']],
      [['Kandy → Nuwara Eliya', '캔디 → 누와라엘리야', 'キャンディ → ヌワラエリヤ'], ['Past Ramboda Falls to a colonial-era tea factory: learn “two leaves and a bud” plucking, follow the whole process and finish with a tasting. Evening walk by Lake Gregory.', '람보다 폭포를 지나 콜로니얼 시대의 차 공장으로. ‘두 잎과 한 싹’ 채엽법과 전 공정을 보고 테이스팅을 합니다. 저녁엔 그레고리 호수 산책.', 'ランボダの滝を経て植民地時代の紅茶工場へ。「一芯二葉」の摘み方と製造工程を見学し、テイスティング。夕方はグレゴリー湖を散策。']],
      [['Horton Plains & tea trails', '호튼 플레인스 & 티 트레일', 'ホートン・プレインズと茶畑の道'], ['Early trek to World’s End and Baker’s Falls, then an afternoon high tea at a colonial heritage hotel.', '이른 아침 월즈 엔드와 베이커스 폭포 트레킹 후, 오후에는 콜로니얼 헤리티지 호텔에서 하이티를 즐깁니다.', '早朝、ワールズエンドとベーカーズ滝へトレッキング。午後はコロニアルな老舗ホテルでハイティー。']],
      [['Nuwara Eliya → Ella', '누와라엘리야 → 엘라', 'ヌワラエリヤ → エッラ'], ['Board the Highland Scenic Train at Nanu Oya, through tunnels, pine forests and tea, then see the Nine Arches Bridge.', '나누오야역에서 산악 열차를 타고 터널과 소나무 숲, 차밭을 지나 엘라로. 나인 아치 브리지를 방문합니다.', 'ナヌオヤ駅から高原列車に乗り、トンネルや松林、茶畑を抜けてエッラへ。ナインアーチ橋を訪ねます。']],
      [['Ella → Haputale → Ella', '엘라 → 하푸탈레 → 엘라', 'エッラ → ハプタレー → エッラ'], ['Through Dambatenne Estate to Lipton’s Seat, with views to the coast on a clear day, and the Dambatenne Tea Factory, built in 1890.', '담바테네 다원을 지나 맑은 날 해안까지 보이는 립톤 시트에 오르고, 1890년에 지어진 담바테네 차 공장을 방문합니다.', 'ダンバテンネ茶園を抜け、晴れた日には海まで見渡せるリプトンズ・シートへ。1890年建造のダンバテンネ紅茶工場も見学。']],
      [['Ella → Colombo', '엘라 → 콜롬보', 'エッラ → コロンボ'], ['Down from the hills to Colombo for a tea-blending masterclass in a city tea lounge, or shopping for single-estate teas.', '고원을 내려와 콜롬보의 티 라운지에서 블렌딩 클래스를 하거나 싱글 이스테이트 홍차를 쇼핑합니다.', '高原を下りコロンボへ。ティーラウンジでブレンド体験、またはシングルエステート紅茶のお買い物。']],
      [['Colombo → departure', '콜롬보 → 출국', 'コロンボ → 出国'], ['A relaxed morning, then transfer to Bandaranaike International Airport.', '여유로운 아침 후 반다라나이케 국제공항으로 이동합니다.', 'ゆったりした朝の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'rail', lbl: { 'Nuwara Eliya': ['start', 8, -6], 'Ella': ['start', 8, 9] },
    img: 'img/tour-rail.webp', hero: 'img/hero-rail.webp',
    rates: [645, 690], xpp: 280, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Scenic railway', '산악 열차', '絶景鉄道'],
    name: ['Scenic Railway & Highland Expedition', '산악 열차 & 하이랜드 여행', '絶景鉄道と高原の旅'],
    blurb: ['Two legs of the famous hill-country train, Horton Plains, the Nine Arches Bridge and Galle Fort.', '유명한 산악 열차 두 구간, 호튼 플레인스, 나인 아치 브리지, 갈레 요새.', '名物の高原列車2区間、ホートン・プレインズ、ナインアーチ橋、ゴール旧市街。'],
    intro: ['Some of the world’s most beautiful railway journeys, through misty mountains, waterfalls and endless tea: from Kandy up to Nuwara Eliya, across colonial viaducts to Ella, then down to the southern plains, Galle and Colombo, with mountain tunnels, tea estates and wide highland views from the train window.', '안개 낀 산, 폭포, 끝없는 차밭을 지나는 세계에서 가장 아름다운 철도 여행입니다. 캔디에서 누와라엘리야로 올라 식민지 시대의 고가교를 건너 엘라로, 다시 남부 평원과 갈레, 콜롬보로 내려갑니다. 산속 터널과 다원, 차창 밖 고원 풍경을 즐깁니다.', '霧の山々、滝、果てしない茶畑を走る、世界屈指の美しい鉄道の旅。キャンディからヌワラエリヤへ上り、植民地時代の高架橋を渡ってエッラへ、そして南部の平原、ゴール、コロンボへ。山のトンネル、茶園、車窓からの高原の眺めを楽しみます。'],
    pace: ['Moderate', '보통', '標準'], best: ['Rail and photo lovers', '철도·사진 애호가', '鉄道・写真好きの方'],
    key: ['2 scenic train rides', '산악 열차 2회 탑승', '絶景列車に2回乗車'],
    route: ['Colombo', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle', 'Colombo'],
    moments: ['Kandy–Nanu Oya and Nanu Oya–Ella trains, World’s End, Nine Arches Bridge, Galle Fort', '캔디–나누오야·나누오야–엘라 열차, 월즈 엔드, 나인 아치 브리지, 갈레 요새', 'キャンディ〜ナヌオヤ・ナヌオヤ〜エッラ列車、ワールズエンド、ナインアーチ橋、ゴール旧市街'],
    hotels: [['Kandy', 'Amaya Hills', 'Grand Kandyan'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green City'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green City'], ['Ella', 'MOI Ella by DBI', 'Hide Ella'], ['Yala', 'Mandara Rosen', 'Mandara Rosen'], ['Colombo', 'Ramada Colombo', 'Cinnamon Lakeside']],
    inc: [['Reserved scenic-train seats, Kandy to Nanu Oya and Nanu Oya to Ella (subject to availability)', '산악 열차 지정석: 캔디–나누오야, 나누오야–엘라 (좌석 상황에 따름)', '絶景列車の指定席：キャンディ〜ナヌオヤ、ナヌオヤ〜エッラ（空席状況による）'], ['Entrance fees: Horton Plains National Park and Galle Fort', '입장료: 호튼 플레인스 국립공원, 갈레 요새', '入場料：ホートン・プレインズ国立公園、ゴール旧市街']],
    exc: [],
    tips: [['Train seats are released by Sri Lanka Railways a few weeks ahead. If the class booked is not available, Deima arranges a private vehicle for that leg.', '열차 좌석은 스리랑카 철도청이 몇 주 전에 판매를 시작합니다. 해당 등급 좌석이 없으면 그 구간은 전용 차량으로 이동합니다.', '列車の座席はスリランカ鉄道が数週間前に販売します。希望のクラスが取れない場合、その区間は専用車で移動します。'], ['Bring warm layers for Nuwara Eliya and the hill-country train.', '누와라엘리야와 산악 열차 구간을 위해 따뜻한 옷을 준비해 주세요.', 'ヌワラエリヤと高原列車用に暖かい服をご用意ください。'], ['Comfortable shoes for station platforms and hikes.', '기차역 승강장과 하이킹을 위해 편한 신발이 필요합니다.', '駅のホームやハイキングには歩きやすい靴が必要です。']],
    days: [
      [['Colombo → Kandy', '콜롬보 → 캔디', 'コロンボ → キャンディ'], ['A private drive to Kandy, the cultural capital in its mountain bowl. Visit the Temple of the Tooth Relic, then an evening show of Kandyan drumming, dance and fire-walking.', '산으로 둘러싸인 문화 수도 캔디로 이동합니다. 불치사를 방문하고 저녁에는 캔디 전통 북, 춤, 불 위 걷기 공연을 관람합니다.', '山に囲まれた文化の都キャンディへ。仏歯寺を訪れ、夜はキャンディの太鼓、踊り、火渡りのショーを鑑賞します。']],
      [['Kandy → Nuwara Eliya by train', '캔디 → 누와라엘리야 (열차)', 'キャンディ → ヌワラエリヤ（列車）'], ['Board the Highland Scenic Train at Kandy or Peradeniya to Nanu Oya, through tunnels, pine forest, waterfalls and tea-covered valleys. Then a guided tea-factory tour and tasting in “Little England”.', '캔디 또는 페라데니야역에서 산악 열차를 타고 터널, 소나무 숲, 폭포, 차밭 계곡을 지나 나누오야로 갑니다. ‘리틀 잉글랜드’에서 차 공장 견학과 시음을 합니다.', 'キャンディまたはペラデニヤ駅から高原列車でナヌオヤへ。トンネル、松林、滝、茶畑の谷を抜けます。「リトル・イングランド」で紅茶工場の見学と試飲。']],
      [['Horton Plains', '호튼 플레인스', 'ホートン・プレインズ'], ['An early trek across the cloud-forest plateau to World’s End, a 4,000-foot drop, and Baker’s Falls. Afternoon at leisure or a colonial high tea.', '이른 아침 구름 숲 고원을 걸어 1,200m 절벽 월즈 엔드와 베이커스 폭포를 찾습니다. 오후는 자유 시간 또는 콜로니얼 하이티.', '早朝、雲霧林の高原を歩き、約1,200mの断崖ワールズエンドとベーカーズ滝へ。午後は自由時間またはコロニアルなハイティー。']],
      [['Nuwara Eliya → Ella by train', '누와라엘리야 → 엘라 (열차)', 'ヌワラエリヤ → エッラ（列車）'], ['The next leg of the hill-country railway from Nanu Oya to Ella, then a tuk-tuk ride or walk to the Nine Arches Bridge, built of stone and brick without steel.', '나누오야에서 엘라까지 산악 철도 다음 구간을 탑니다. 이어서 툭툭이나 도보로 철근 없이 돌과 벽돌로 지은 나인 아치 브리지를 찾습니다.', 'ナヌオヤからエッラまで、高原鉄道の次の区間へ。トゥクトゥクか徒歩で、鉄を使わず石とレンガで造られたナインアーチ橋へ。']],
      [['Ella → Yala', '엘라 → 얄라', 'エッラ → ヤーラ'], ['A sunrise hike up Little Adam’s Peak over the Ella Gap, then down past Ravana Falls to the southern plains. Afternoon at the resort or an optional safari.', '해돋이에 리틀 아담스 피크에 올라 엘라 갭을 내려다본 뒤, 라바나 폭포를 지나 남부 평원으로 내려갑니다. 오후는 리조트 휴식 또는 선택 사파리.', '朝日とともにリトル・アダムスピークに登りエッラ・ギャップを一望。ラーワナ滝を経て南部の平原へ。午後はリゾートで休憩、またはオプションのサファリ。']],
      [['Yala → Galle → Colombo', '얄라 → 갈레 → 콜롬보', 'ヤーラ → ゴール → コロンボ'], ['West along the southern coast to UNESCO-listed Galle Fort: 17th-century ramparts, artisan shops and the lighthouse. Then the expressway to Colombo.', '남부 해안을 따라 유네스코 유산 갈레 요새로 가서 17세기 성벽, 공방 상점, 등대를 둘러보고 고속도로로 콜롬보에 갑니다.', '南海岸を西へ、世界遺産ゴール旧市街へ。17世紀の城壁、工芸品店、灯台を散策し、高速道路でコロンボへ。']],
      [['Colombo → departure', '콜롬보 → 출국', 'コロンボ → 出国'], ['A relaxed morning, then transfer to Bandaranaike International Airport.', '여유로운 아침 후 반다라나이케 국제공항으로 이동합니다.', 'ゆったりした朝の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'beach', pdf: 'pdf/Deima-Tropical-Beach-Coastal-7D6N.pdf',
    img: 'img/tour-beach.webp', hero: 'img/hero-beach.webp',
    rates: [685, 775], xpp: 290, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Beach', '비치', 'ビーチ'],
    name: ['Tropical Beach & Coastal Expedition', '트로피컬 비치 & 해안', 'トロピカルビーチ＆海岸'],
    blurb: ['Golden beaches, Galle Fort, whale watching and sea-turtle conservation.', '황금빛 해변, 갈레 요새, 고래 관찰과 바다거북 보호소.', '黄金色のビーチ、ゴール旧市街、ホエールウォッチングとウミガメ保護。'],
    intro: ['A sun-drenched coastal escape: from Colombo to the golden sands of Bentota, the ramparts of Galle, whale-watching in Mirissa and the wild beaches of Tangalle and the Yala coast, with snorkelling, marine safaris and Indian Ocean sunsets.', '햇살 가득한 해안 여행. 콜롬보에서 벤토타의 황금빛 모래사장, 갈레 성벽, 미리사의 고래 관찰, 탕갈레와 얄라 해안의 한적한 해변까지 스노클링과 바다 사파리, 인도양의 석양을 즐깁니다.', '陽光あふれる海岸の旅。コロンボからベントタの黄金の砂浜、ゴールの城壁、ミリッサのホエールウォッチング、タンガッラとヤーラ海岸の手つかずのビーチへ。シュノーケリング、海のサファリ、インド洋の夕日。'],
    pace: ['Relaxed', '여유로움', 'ゆったり'], best: ['Families and honeymooners', '가족, 신혼여행', 'ご家族・ハネムーン'],
    key: ['Whale-watching coast', '고래 관찰 해안', 'クジラの海岸'],
    route: ['Colombo', 'Bentota', 'Galle', 'Mirissa', 'Tangalle', 'Yala Coast', 'Colombo'],
    moments: ['Whale & dolphin safari, turtle hatchery, Galle rampart sunsets', '고래·돌고래 사파리, 바다거북 부화장, 갈레 성벽 석양', 'クジラ・イルカのサファリ、ウミガメ孵化場、ゴール城壁の夕日'],
    hotels: [['Bentota', 'Moi Induruwa by DBI', 'Cinnamon Bentota Beach'], ['Galle', 'Galle Fort Hotel', 'Radisson Blu'], ['Mirissa', 'Mandara Resort', 'Mandara Resort'], ['Tangalle', 'Lagoon Paradise', 'Lagoon Paradise'], ['Yala Coast', 'Mandara Rosen', 'Mandara Rosen'], ['Colombo', 'Pegasus Reef', 'Mount Lavinia Hotel']],
    inc: [['Sightseeing package: Galle Fort, Madu River boat safari, Yala safari, whale watching from Mirissa and a Colombo city tour', '관광 패키지: 갈레 요새, 마두 강 보트 사파리, 얄라 사파리, 미리사 고래 관찰, 콜롬보 시내 관광', '観光パッケージ：ゴール旧市街、マドゥ川ボートサファリ、ヤーラ・サファリ、ミリッサのホエールウォッチング、コロンボ市内観光'], ['Entrance fees and boat arrangements for Galle Fort and coastal visits', '갈레 요새 및 해안 방문 입장료와 보트 수배', 'ゴール旧市街・海岸観光の入場料とボート手配']],
    exc: [['Optional add-ons: water-sports rentals and turtle hatchery donations', '선택 사항: 수상 스포츠 장비 대여, 거북 부화장 기부금', 'オプション：マリンスポーツ用具のレンタル、ウミガメ孵化場への寄付']],
    tips: [['Bring beachwear, sunscreen, a hat and sunglasses.', '수영복, 자외선 차단제, 모자, 선글라스를 준비해 주세요.', '水着、日焼け止め、帽子、サングラスをご用意ください。'], ['Whale-watching trips depend on sea and weather conditions.', '고래 관찰은 바다와 날씨 상황에 따라 달라집니다.', 'ホエールウォッチングは海と天候の状況によります。']],
    days: [
      [['Colombo → Bentota', '콜롬보 → 벤토타', 'コロンボ → ベントタ'], ['Down the southern coastal highway to Bentota’s wide golden beaches and calm lagoon. Afternoon under the palms and a sunset on the Indian Ocean.', '남부 해안 고속도로를 따라 넓은 황금빛 해변과 잔잔한 석호의 벤토타로. 야자수 아래 오후와 인도양 석양을 즐깁니다.', '南部海岸道路でベントタへ。広い黄金の砂浜と穏やかなラグーン。ヤシの木陰で過ごし、インド洋の夕日を。']],
      [['Bentota → Galle', '벤토타 → 갈레', 'ベントタ → ゴール'], ['A turtle hatchery on the way, then UNESCO-listed Galle Fort: Dutch colonial streets, cafés and sunset from the ramparts.', '가는 길에 바다거북 부화장을 들른 뒤, 유네스코 유산 갈레 요새의 네덜란드풍 거리와 카페, 성벽 위 석양을 즐깁니다.', '途中でウミガメ孵化場へ。世界遺産ゴール旧市街のオランダ植民地時代の街並みとカフェ、城壁からの夕日。']],
      [['Galle → Mirissa', '갈레 → 미리사', 'ゴール → ミリッサ'], ['Mirissa’s crescent beach for swimming, then Parrot Rock or Coconut Tree Hill for the view.', '초승달 모양의 미리사 해변에서 수영하고, 패럿 록이나 코코넛 트리 힐에서 전망을 즐깁니다.', '三日月形のミリッサ・ビーチで泳ぎ、パロット・ロックやココナッツ・ツリー・ヒルから眺望を。']],
      [['Mirissa → Tangalle', '미리사 → 탕갈레', 'ミリッサ → タンガッラ'], ['An early whale and dolphin safari from Mirissa harbour, one of the best places in the world to see blue whales, then on to Tangalle’s quieter beaches.', '세계적인 흰긴수염고래 관찰지 미리사 항구에서 이른 아침 고래·돌고래 사파리를 즐긴 뒤 한적한 탕갈레 해변으로.', '世界有数のシロナガスクジラ観察地、ミリッサ港から早朝のクジラ・イルカサファリ。その後、静かなタンガッラのビーチへ。']],
      [['Tangalle → Yala Coast', '탕갈레 → 얄라 해안', 'タンガッラ → ヤーラ海岸'], ['Quiet coves or the Rekawa turtle conservation project, then to an eco-lodge where Yala’s dry wilderness meets the ocean.', '한적한 만이나 레카와 바다거북 보호 프로젝트를 둘러본 뒤, 얄라의 야생과 바다가 만나는 에코 롯지로.', '静かな入り江やレカワのウミガメ保護プロジェクトを訪ね、ヤーラの原野と海が出会うエコロッジへ。']],
      [['Yala Coast → Colombo', '얄라 해안 → 콜롬보', 'ヤーラ海岸 → コロンボ'], ['Back via the Southern Expressway for craft shopping and street food on Galle Face Green.', '남부 고속도로로 콜롬보에 돌아와 공예품 쇼핑과 골페이스 그린의 길거리 음식을 즐깁니다.', '南部高速道路でコロンボへ戻り、クラフトのお買い物とゴール・フェイス・グリーンの屋台料理。']],
      [['Colombo → departure', '콜롬보 → 출국', 'コロンボ → 出国'], ['A relaxed morning, then transfer to Bandaranaike International Airport.', '여유로운 아침 후 반다라나이케 국제공항으로 이동합니다.', 'ゆったりした朝の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'wildlife', lbl: { 'Udawalawe': ['middle', 0, -11], 'Sinharaja': ['end', -8, 10] },
    img: 'img/tour-wildlife.webp', hero: 'img/hero-wildlife.webp',
    rates: [690, 710], xpp: 430, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Wildlife', '야생동물', '野生動物'],
    name: ['Wildlife Expedition', '야생동물 사파리 여행', '野生動物サファリの旅'],
    blurb: ['Six national parks and reserves: leopards in Wilpattu and Yala, elephant herds in Udawalawe and the Sinharaja rainforest.', '국립공원·보호구역 6곳: 윌파투와 얄라의 표범, 우다왈라웨의 코끼리 떼, 신하라자 열대우림.', '6つの国立公園・保護区：ウィルパットゥとヤーラのヒョウ、ウダワラウェのゾウの群れ、シンハラジャ熱帯雨林。'],
    intro: ['Sri Lanka’s best national parks, misty highlands and ancient rainforest in one week: from the dry-zone wilderness of Wilpattu to the cloud forests of Horton Plains, the elephants of Udawalawe, the wetlands of Bundala, leopard country in Yala and the UNESCO-listed Sinharaja Rainforest.', '스리랑카 최고의 국립공원과 안개 낀 고원, 오래된 열대우림을 일주일에 담았습니다. 건조 지대 윌파투에서 호튼 플레인스의 구름 숲, 우다왈라웨의 코끼리, 분달라 습지, 얄라의 표범 서식지, 유네스코 유산 신하라자 열대우림까지 이어집니다.', 'スリランカ屈指の国立公園、霧の高原、太古の熱帯雨林を1週間で。乾燥地帯のウィルパットゥから、ホートン・プレインズの雲霧林、ウダワラウェのゾウ、ブンダラの湿地、ヤーラのヒョウの生息地、世界遺産シンハラジャ熱帯雨林へ。'],
    pace: ['Moderate', '보통', '標準'], best: ['Nature and photo lovers', '자연·사진 애호가', '自然・写真好きの方'],
    key: ['6 parks & reserves', '공원·보호구역 6곳', '公園・保護区6か所'],
    route: ['Colombo', 'Wilpattu', 'Nuwara Eliya', 'Udawalawe', 'Yala', 'Sinharaja', 'Colombo'],
    moments: ['Wilpattu safari, World’s End, Bundala birdlife, full-day Yala safari, Sinharaja walk', '윌파투 사파리, 월즈 엔드, 분달라 탐조, 얄라 종일 사파리, 신하라자 숲길', 'ウィルパットゥ・サファリ、ワールズエンド、ブンダラの野鳥、ヤーラ終日サファリ、シンハラジャの森歩き'],
    hotels: [['Anuradhapura', 'Rajarata Hotel', 'Golden Gate Hotel'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green Hills'], ['Udawalawe', 'Grand Udawalawe', 'Grand Udawalawe'], ['Yala', 'Mandara Rosen', 'Charya Resort & Spa'], ['Yala', 'Mandara Rosen', 'Charya Resort & Spa'], ['Sinharaja', 'Boulder Garden', 'Boulder Garden']],
    inc: [['Entrance fees: Wilpattu, Horton Plains, Udawalawe, Bundala and Yala national parks, and Sinharaja Rainforest', '입장료: 윌파투, 호튼 플레인스, 우다왈라웨, 분달라, 얄라 국립공원 및 신하라자 열대우림', '入場料：ウィルパットゥ、ホートン・プレインズ、ウダワラウェ、ブンダラ、ヤーラの各国立公園、シンハラジャ熱帯雨林']],
    exc: [],
    tips: [['Cover shoulders and knees when visiting sacred places.', '성지 방문 시 어깨와 무릎을 가리는 복장이 필요합니다.', '聖地では肩と膝を覆う服装が必要です。'], ['Not wheelchair accessible.', '휠체어 이용이 어려운 일정입니다.', '車椅子でのご参加は難しい行程です。']],
    days: [
      [['Colombo → Wilpattu', '콜롬보 → 윌파투', 'コロンボ → ウィルパットゥ'], ['Drive to Wilpattu, Sri Lanka’s largest national park, known for its natural lakes (“villus”) and quiet trails. Evening safari for leopards, sloth bears, deer, crocodiles and elephants. Overnight in Anuradhapura.', '자연 호수 ‘빌루’로 유명한 스리랑카 최대의 국립공원 윌파투로 이동합니다. 저녁 사파리에서 표범, 느림보곰, 사슴, 악어, 코끼리를 찾습니다. 아누라다푸라 숙박.', '天然の湖「ヴィル」で知られるスリランカ最大の国立公園ウィルパットゥへ。夕方のサファリでヒョウ、ナマケグマ、シカ、ワニ、ゾウを探します。アヌラーダプラ泊。']],
      [['Wilpattu → Horton Plains → Nuwara Eliya', '윌파투 → 호튼 플레인스 → 누와라엘리야', 'ウィルパットゥ → ホートン・プレインズ → ヌワラエリヤ'], ['From dry forest up into tea country and a guided hike in Horton Plains to World’s End and Baker’s Falls, then on to Nuwara Eliya.', '건조림에서 차 산지로 올라가 호튼 플레인스에서 월즈 엔드와 베이커스 폭포까지 가이드 트레킹을 한 뒤 누와라엘리야로 갑니다.', '乾燥林から茶畑の高原へ。ホートン・プレインズでワールズエンドとベーカーズ滝へのガイド付きハイキングの後、ヌワラエリヤへ。']],
      [['Nuwara Eliya → Udawalawe', '누와라엘리야 → 우다왈라웨', 'ヌワラエリヤ → ウダワラウェ'], ['Down through tea estates and mountain villages to the plains of Udawalawe, famous for its large herds of wild Asian elephants.', '차밭과 산골 마을을 지나 야생 아시아코끼리 떼로 유명한 우다왈라웨 평원으로 내려갑니다.', '茶園と山村を抜け、野生のアジアゾウの群れで有名なウダワラウェの平原へ下ります。']],
      [['Udawalawe → Bundala → Yala', '우다왈라웨 → 분달라 → 얄라', 'ウダワラウェ → ブンダラ → ヤーラ'], ['An afternoon safari in Bundala, a Ramsar wetland of lagoons and dunes with flamingos, pelicans, storks, elephants and crocodiles, then on to Yala.', '석호와 사구가 있는 람사르 습지 분달라에서 오후 사파리를 즐기며 플라밍고, 펠리컨, 황새, 코끼리, 악어를 만난 뒤 얄라로 갑니다.', 'ラグーンと砂丘のラムサール湿地ブンダラで午後のサファリ。フラミンゴ、ペリカン、コウノトリ、ゾウ、ワニを観察し、ヤーラへ。']],
      [['Yala full-day safari', '얄라 종일 사파리', 'ヤーラ終日サファリ'], ['A full-day private safari in Yala, home to one of the world’s highest densities of leopards, with sloth bears, elephants, jackals and 200+ bird species, and a packed bush lunch in the park.', '세계에서 표범 밀도가 가장 높은 곳 중 하나인 얄라에서 종일 전용 사파리를 즐깁니다. 느림보곰, 코끼리, 자칼, 200종 이상의 새를 만나고 공원 안에서 도시락 점심을 먹습니다.', '世界有数のヒョウ密度を誇るヤーラで終日のプライベートサファリ。ナマケグマ、ゾウ、ジャッカル、200種以上の鳥を探し、園内で弁当の昼食。']],
      [['Yala → Sinharaja', '얄라 → 신하라자', 'ヤーラ → シンハラジャ'], ['Through villages and rice fields to the UNESCO-listed Sinharaja Rainforest for a guided walk on the forest edge and the sounds of the forest at night.', '마을과 논을 지나 유네스코 유산 신하라자 열대우림으로 가서 숲 가장자리를 가이드와 걷고 밤의 숲 소리를 듣습니다.', '村や田んぼを抜け、世界遺産シンハラジャ熱帯雨林へ。森の縁をガイドと歩き、夜の森の音に耳を澄ませます。']],
      [['Sinharaja → Colombo', '신하라자 → 콜롬보', 'シンハラジャ → コロンボ'], ['A relaxed morning in the rainforest, then the drive back to Colombo.', '열대우림에서 여유로운 아침을 보낸 뒤 콜롬보로 돌아갑니다.', '熱帯雨林でゆっくり朝を過ごし、コロンボへ戻ります。']]
    ]
  },
  {
    id: 'culinary', pdf: 'pdf/Deima-Culinary-Food-7D6N.pdf',
    img: 'img/tour-culinary.webp', hero: 'img/hero-culinary.webp',
    rates: [570, 660], xpp: 200, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Culinary', '미식', '食'],
    name: ['Culinary & Food Expedition', '미식 & 푸드', '食と料理の旅'],
    blurb: ['Street food, village cooking, spice gardens and a seaside cooking class.', '길거리 음식, 마을 요리 체험, 향신료 정원, 해변 쿠킹 클래스.', '屋台料理、村の料理体験、スパイスガーデン、海辺の料理教室。'],
    intro: ['Taste your way across the spice island: Colombo’s street food, village kitchens near Sigiriya, the spice gardens of Matale, tea country and the seafood of Galle, learning secret curry blends and how to make hoppers and kottu roti along the way.', '향신료의 섬을 맛으로 여행합니다. 콜롬보의 길거리 음식, 시기리야 마을 부엌, 마탈레의 향신료 정원, 차 산지와 갈레의 해산물까지. 커리 블렌딩과 호퍼, 코투 로티 만드는 법도 배웁니다.', 'スパイスの島を味わう旅。コロンボの屋台、シーギリヤ近くの村の台所、マータレーのスパイスガーデン、紅茶の高原、ゴールのシーフードへ。カレーの調合やホッパー、コットゥ・ロティ作りも学びます。'],
    pace: ['Easy', '쉬움', 'やさしい'], best: ['Food lovers', '미식가', '食を楽しみたい方'],
    key: ['3 cooking classes', '요리 체험 3회', '料理体験3回'],
    route: ['Colombo', 'Sigiriya', 'Matale', 'Kandy', 'Nuwara Eliya', 'Galle', 'Colombo'],
    moments: ['Village cooking, spice garden, high tea, seaside cooking class', '마을 요리 체험, 향신료 정원, 하이티, 해변 쿠킹 클래스', '村の料理体験、スパイスガーデン、ハイティー、海辺の料理教室'],
    hotels: [['Colombo', 'Fairway Colombo', 'Cinnamon Lakeside'], ['Sigiriya', 'Camellia Resort & Spa', 'Camellia Resort & Spa'], ['Kandy', 'Amaya Hills', 'Amaya Hills'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green City'], ['Galle', 'Moi Induruwa', 'Mandara Resort & Spa'], ['Colombo', 'Fairway Colombo', 'Cinnamon Lakeside']],
    inc: [['Entrance fees and guided tours: spice garden, village cooking demonstration, tea-factory tasting and cooking masterclasses', '입장료 및 가이드 투어: 향신료 정원, 마을 요리 시연, 차 공장 테이스팅, 쿠킹 마스터클래스', '入場料・ガイド付き体験：スパイスガーデン、村の料理実演、紅茶工場テイスティング、料理マスタークラス']],
    exc: [],
    tips: [['Tell us about food allergies or diets (vegetarian, vegan, gluten-free) at booking, so classes and meals can be adapted.', '음식 알레르기나 식단(채식, 비건, 글루텐 프리)은 예약 시 알려주세요. 요리 수업과 식사를 맞춰 드립니다.', '食物アレルギーや食事制限（ベジタリアン、ヴィーガン、グルテンフリー）は予約時にお知らせください。料理教室と食事を調整します。']],
    days: [
      [['Colombo street food', '콜롬보 길거리 음식', 'コロンボの屋台料理'], ['A foodie walk through Colombo for “short eats”, fish cutlets and egg hoppers, then sizzling kottu roti and king coconut on Galle Face Green.', '콜롬보 거리에서 ‘쇼트 잇츠’, 생선 커틀릿, 에그 호퍼를 맛보고, 골페이스 그린에서 코투 로티와 킹 코코넛을 즐깁니다.', 'コロンボの街で「ショートイーツ」、フィッシュカツレツ、エッグホッパーを味わい、ゴール・フェイス・グリーンでコットゥ・ロティとキングココナッツを。']],
      [['Colombo → Sigiriya', '콜롬보 → 시기리야', 'コロンボ → シーギリヤ'], ['Roadside fruit stalls, then a hands-on village cooking session: grinding spices on stone, hand-pressed coconut milk and curries served on a lotus leaf.', '길가 과일 노점을 들른 뒤 마을 요리 체험: 돌절구에 향신료를 갈고 코코넛 밀크를 짜서 연잎 위에 커리를 차립니다.', '道端の果物屋台に立ち寄り、村の料理体験へ。石臼でスパイスを挽き、ココナッツミルクを搾り、蓮の葉にカレーを盛り付けます。']],
      [['Sigiriya → Matale → Kandy', '시기리야 → 마탈레 → 캔디', 'シーギリヤ → マータレー → キャンディ'], ['An organic spice garden in Matale (vanilla, cardamom, cinnamon) with a spiced lunch, then Kandy’s Central Market.', '마탈레의 유기농 향신료 정원(바닐라, 카다멈, 시나몬)과 향신료 점심, 이어서 캔디 중앙시장을 둘러봅니다.', 'マータレーの有機スパイスガーデン（バニラ、カルダモン、シナモン）とスパイスランチ。その後キャンディ中央市場へ。']],
      [['Kandy → Nuwara Eliya', '캔디 → 누와라엘리야', 'キャンディ → ヌワラエリヤ'], ['A tea-factory tasting masterclass of black, green and silver-tip teas, then a classic high tea at a heritage colonial hotel.', '차 공장에서 홍차·녹차·실버팁 테이스팅 클래스를 하고, 콜로니얼 헤리티지 호텔에서 클래식 하이티를 즐깁니다.', '紅茶工場で紅茶・緑茶・シルバーチップのテイスティング講座。コロニアルな老舗ホテルで本格ハイティー。']],
      [['Nuwara Eliya → Galle', '누와라엘리야 → 갈레', 'ヌワラエリヤ → ゴール'], ['Buffalo curd with kithul treacle on the way, food boutiques in Galle Fort, and a seafood dinner in southern coconut gravies.', '가는 길에 키툴 시럽을 곁들인 버팔로 커드를 맛보고, 갈레 요새의 식료품 부티크와 코코넛 소스 해산물 저녁을 즐깁니다.', '途中でキトゥル蜜をかけた水牛のカードを。ゴール旧市街のフードブティックと、ココナッツソースのシーフードディナー。']],
      [['Galle → Colombo', '갈레 → 콜롬보', 'ゴール → コロンボ'], ['A seaside cooking class with an expert chef (fish ambul thiyal, tempered dhal), then a farewell dinner at a renowned Colombo restaurant.', '전문 셰프의 해변 쿠킹 클래스(피시 암불 티얄, 템퍼드 달) 후, 콜롬보의 유명 레스토랑에서 송별 만찬을 즐깁니다.', 'シェフによる海辺の料理教室（フィッシュ・アンブル・ティヤル、テンパード・ダール）。コロンボの名店でお別れディナー。']],
      [['Colombo → departure', '콜롬보 → 출국', 'コロンボ → 出国'], ['A relaxed morning, then transfer to Bandaranaike International Airport.', '여유로운 아침 후 반다라나이케 국제공항으로 이동합니다.', 'ゆったりした朝の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'ayurveda', pdf: 'pdf/Deima-Ayurveda-Wellness-Luxury-7D6N.pdf',
    img: 'img/tour-ayurveda.webp', hero: 'img/hero-ayurveda.webp',
    price: 2620, meals: ['Full board (Ayurvedic)', '전 식사 포함 (아유르베다식)', '3食付き（アーユルヴェーダ食）'],
    theme: ['Ayurveda · Luxury', '아유르베다 · 럭셔리', 'アーユルヴェーダ'],
    name: ['Ayurveda & Wellness Sanctuary', '아유르베다 & 웰니스', 'アーユルヴェーダ＆ウェルネス'],
    blurb: ['Doctor consultations, tailored therapies, daily yoga and meditation, all meals included.', '전문의 상담, 맞춤 테라피, 매일의 요가와 명상, 전 식사 포함.', '医師のカウンセリング、オーダーメイド施術、毎日のヨガと瞑想、3食付き。'],
    intro: ['Sri Lanka’s 5,000-year-old healing tradition in a luxury retreat: consultations with resident Ayurvedic doctors, tailored herbal therapies, Abhyanga oil massages, guided yoga and meditation, in sanctuaries from the beach at Bentota to the hills of Kandy and Nuwara Eliya.', '5,000년 전통의 스리랑카 치유법을 럭셔리 리트리트로 경험합니다. 상주 아유르베다 의사 상담, 맞춤 허브 테라피, 아비양가 오일 마사지, 요가와 명상을 벤토타 해변부터 캔디와 누와라엘리야의 고원까지 이어갑니다.', '5000年の歴史をもつスリランカの癒やしを、ラグジュアリーなリトリートで。常駐アーユルヴェーダ医師の診察、オーダーメイドのハーブ療法、アビヤンガ・オイルマッサージ、ヨガと瞑想を、ベントタの海辺からキャンディやヌワラエリヤの高原まで。'],
    pace: ['Gentle', '편안함', 'ゆるやか'], best: ['Wellness travellers', '웰니스 여행객', '癒やしを求める方'],
    key: ['Full board', '전 식사 포함', '3食付き'],
    route: ['Colombo', 'Bentota', 'Kandy', 'Nuwara Eliya', 'Southern Coast', 'Colombo'],
    moments: ['Dosha consultation, Shirodhara, herbal garden, sound healing', '도샤 진단, 시로다라, 허브 정원, 사운드 힐링', 'ドーシャ診断、シロダーラ、ハーブ園、サウンドヒーリング'],
    hotels: [['Bentota', 'Barberyn Reef'], ['Kandy', 'Santani Wellness'], ['Kandy', 'Santani Wellness'], ['Nuwara Eliya', 'Araliya Green Hills'], ['Southern Coast', 'Barberyn Beach'], ['Southern Coast', 'Barberyn Beach']],
    inc: [['Full-board Ayurvedic meal plan designed by Ayurvedic doctors', '아유르베다 의사가 설계한 전 식사 아유르베다 식단', 'アーユルヴェーダ医師監修の3食付き食事プラン'], ['Daily morning and evening yoga and meditation', '매일 아침·저녁 요가와 명상', '毎日朝夕のヨガと瞑想'], ['Daily personalised treatments and oil therapies prescribed by resident doctors', '상주 의사가 처방하는 매일의 맞춤 치료와 오일 테라피', '常駐医師が処方する毎日のオーダーメイド施術とオイル療法'], ['First and final doctor consultations with lifestyle charts', '첫·마지막 의사 상담과 생활 습관 가이드', '初回・最終の医師診察とライフスタイル指導']],
    exc: [['Laboratory tests and long-term take-home herbal medicines', '진단 검사 및 장기 복용 허브 약', '臨床検査、持ち帰り用の長期ハーブ薬']],
    free: [['Daily herbal teas and fresh organic juices', '매일 허브티와 신선한 유기농 주스', '毎日のハーブティーと新鮮なオーガニックジュース']],
    days: [
      [['Colombo → Bentota', '콜롬보 → 벤토타', 'コロンボ → ベントタ'], ['Check in to a beachfront Ayurvedic sanctuary. Your doctor reads your pulse and body type to set your treatment and diet plan; first Abhyanga massage and herbal steam bath.', '해변의 아유르베다 리조트에 체크인. 의사가 맥진과 체질 진단으로 치료와 식단을 정하고, 첫 아비양가 마사지와 허브 스팀 배스를 받습니다.', 'ビーチフロントのアーユルヴェーダ施設へ。医師が脈診と体質診断で施術と食事プランを決め、最初のアビヤンガとハーブスチームバス。']],
      [['Bentota → Kandy', '벤토타 → 캔디', 'ベントタ → キャンディ'], ['Sunrise yoga and breathwork on the beach, a certified herbal garden in Matale on the way, and evening meditation above the forest.', '해변 일출 요가와 호흡 수련 후, 마탈레의 인증 허브 정원을 거쳐 캔디로. 저녁엔 숲을 내려다보며 명상합니다.', 'ビーチで朝日のヨガと呼吸法。マータレーの認定ハーブ園を経てキャンディへ。夜は森を見下ろして瞑想。']],
      [['Kandy', '캔디', 'キャンディ'], ['Morning yoga, the Royal Botanical Gardens, a Shirodhara treatment in the afternoon and the Temple of the Tooth in the evening.', '아침 요가, 왕립 식물원, 오후 시로다라 치료, 저녁엔 불치사를 방문합니다.', '朝のヨガ、王立植物園、午後はシロダーラ、夜は仏歯寺へ。']],
      [['Kandy → Nuwara Eliya', '캔디 → 누와라엘리야', 'キャンディ → ヌワラエリヤ'], ['Cool mountain air as natural therapy: a gentle walk by Lake Gregory or through tea, herbal infusions, foot reflexology and herbal compresses.', '서늘한 산 공기가 자연 치유가 됩니다. 그레고리 호수나 차밭을 산책하고, 허브차와 발 반사요법, 허브 찜질을 받습니다.', '涼しい高原の空気が自然療法に。グレゴリー湖や茶畑を散策し、ハーブティー、足裏リフレクソロジー、ハーブ温湿布。']],
      [['Nuwara Eliya → south coast', '누와라엘리야 → 남부 해안', 'ヌワラエリヤ → 南海岸'], ['Down to a quiet wellness resort on the south coast for a detoxifying herbal body treatment and an Ayurvedic vegetarian dinner by the sea.', '남부 해안의 조용한 웰니스 리조트로 이동해 디톡스 허브 바디 트리트먼트와 바닷가의 아유르베다 채식 저녁을 즐깁니다.', '南海岸の静かなウェルネスリゾートへ。デトックスのハーブ・ボディトリートメントと、海辺のアーユルヴェーダ菜食ディナー。']],
      [['South coast', '남부 해안', '南海岸'], ['Beach yoga, a final doctor consultation with advice on diet and daily routine, a herbal flower bath and singing-bowl sound healing.', '해변 요가, 식단과 생활 습관에 관한 마지막 의사 상담, 허브 꽃 목욕과 싱잉볼 사운드 힐링.', 'ビーチヨガ、食事と生活習慣についての最終診察、ハーブのフラワーバスとシンギングボウルのサウンドヒーリング。']],
      [['South coast → departure', '남부 해안 → 출국', '南海岸 → 出国'], ['Sunrise yoga and breakfast, then transfer to Bandaranaike International Airport.', '일출 요가와 아침 식사 후 반다라나이케 국제공항으로 이동합니다.', '朝日のヨガと朝食の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'adventure', lbl: { 'Nuwara Eliya': ['middle', 0, 22], 'Kitulgala': ['middle', 0, -11], 'Ella': ['start', 8, -4] }, pdf: 'pdf/Deima-Adventure-Adrenaline-7D6N.pdf',
    img: 'img/tour-adventure.webp', hero: 'img/hero-adventure.webp',
    rates: [580, 705], xpp: 155, meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Adventure', '어드벤처', 'アドベンチャー'],
    name: ['Adventure & Adrenaline Expedition', '어드벤처 & 액티비티', 'アドベンチャー＆アクティビティ'],
    blurb: ['White-water rafting, ziplines, the World’s End trek and water sports.', '래프팅, 집라인, 월즈 엔드 트레킹과 수상 스포츠.', 'ラフティング、ジップライン、ワールズエンド・トレッキング、マリンスポーツ。'],
    intro: ['An adrenaline week across Sri Lanka’s rivers, mountains and coast: white-water rafting in Kitulgala, the peaks of Ella, the World’s End trek, the wild Knuckles range and water sports in Bentota.', '스리랑카의 강과 산, 바다를 누비는 액티비티 일주일. 키툴갈라 래프팅, 엘라의 봉우리, 월즈 엔드 트레킹, 너클스 산맥과 벤토타의 수상 스포츠까지.', 'スリランカの川、山、海を駆けめぐる1週間。キトゥルガラのラフティング、エッラの山々、ワールズエンド・トレッキング、ナックルズ山脈、ベントタのマリンスポーツ。'],
    pace: ['Active', '활동적', 'アクティブ'], best: ['Active groups and students', '활동적인 그룹, 학생', 'アクティブなグループ・学生'],
    key: ['4 treks & rafting', '트레킹 4회 & 래프팅', 'トレッキング4回＆ラフティング'],
    route: ['Colombo', 'Kitulgala', 'Ella', 'Nuwara Eliya', 'Knuckles', 'Bentota', 'Colombo'],
    moments: ['Rafting, Ella Rock, Knuckles trek, jet ski, mangrove safari', '래프팅, 엘라 록, 너클스 트레킹, 제트스키, 맹그로브 사파리', 'ラフティング、エッラ・ロック、ナックルズ・トレッキング、ジェットスキー、マングローブ・サファリ'],
    hotels: [['Kitulgala', 'Plantation Hotel or similar', 'Moksha at Kitulgala or similar'], ['Ella', 'MOI Ella by DBI', 'Newburgh Ella or similar'], ['Nuwara Eliya', 'Araliya Red', 'Araliya Green Hills'], ['Knuckles', 'The Riv Eco Villa or similar', 'The Riv Eco Villa or similar'], ['Bentota', 'Moi Induruwa', 'Cinnamon Bentota Beach'], ['Colombo', 'Fairway Colombo', 'Cinnamon Lakeside']],
    inc: [['Entrance fees for Horton Plains and the Knuckles trekking tracks', '호튼 플레인스 및 너클스 트레킹 코스 입장료', 'ホートン・プレインズとナックルズのトレッキングコース入場料']],
    exc: [['Optional activities: rafting permits, zipline tickets, water-sports rentals', '선택 액티비티: 래프팅 허가, 집라인 티켓, 수상 스포츠 장비 대여', 'オプション：ラフティング許可、ジップライン、マリンスポーツ用具']],
    tips: [['Outdoor clothing, sturdy trekking shoes and swimwear with a change of clothes are required.', '야외 활동복, 튼튼한 트레킹화, 수영복과 갈아입을 옷이 필요합니다.', 'アウトドア用の服、丈夫なトレッキングシューズ、水着と着替えが必要です。'], ['Activities depend on the weather, especially river levels for rafting and safety on mountain treks.', '활동은 날씨에 따라 달라지며, 특히 래프팅은 강 수위, 산악 트레킹은 안전 상황에 따릅니다.', 'アクティビティは天候によります。特にラフティングは川の水位、山のトレッキングは安全状況次第です。']],
    days: [
      [['Colombo → Kitulgala', '콜롬보 → 키툴갈라', 'コロンボ → キトゥルガラ'], ['To Sri Lanka’s adventure capital on the Kelani River for 5 km of white-water rafting, a river bath and an evening jungle trek.', '켈라니 강의 액티비티 중심지 키툴갈라에서 5km 급류 래프팅, 강 수영, 저녁 정글 트레킹을 즐깁니다.', 'ケラニ川沿いのアクティビティの拠点キトゥルガラで5kmのラフティング、川遊び、夕方のジャングル・トレッキング。']],
      [['Kitulgala → Ella', '키툴갈라 → 엘라', 'キトゥルガラ → エッラ'], ['A scenic mountain drive, then Little Adam’s Peak or Ella Rock, with the option of the mega zipline over the canopy.', '아름다운 산길을 달려 엘라로. 리틀 아담스 피크나 엘라 록에 오르고, 원하면 숲 위를 가로지르는 메가 집라인을 탑니다.', '絶景の山道でエッラへ。リトル・アダムス・ピークまたはエッラ・ロックに登り、希望者は森の上を渡るメガ・ジップラインも。']],
      [['Ella → Horton Plains → Nuwara Eliya', '엘라 → 호튼 플레인스 → 누와라엘리야', 'エッラ → ホートン・プレインズ → ヌワラエリヤ'], ['A guided trek across Sri Lanka’s highest plateau to World’s End, a 4,000-foot drop, and Baker’s Falls.', '스리랑카 최고 고원을 가이드와 함께 걸어 4,000피트 절벽 월즈 엔드와 베이커스 폭포에 갑니다.', 'スリランカ最高地の高原をガイドと歩き、高さ約1,200mの断崖ワールズエンドとベーカーズ滝へ。']],
      [['Nuwara Eliya → Knuckles', '누와라엘리야 → 너클스', 'ヌワラエリヤ → ナックルズ'], ['A full-day guided trek in the UNESCO-listed Knuckles range: remote trails, waterfalls, rice terraces and natural rock pools.', '유네스코 유산 너클스 산맥에서 종일 가이드 트레킹: 외딴 길, 폭포, 계단식 논과 천연 바위 수영장.', '世界遺産ナックルズ山脈で終日ガイド付きトレッキング。秘境の道、滝、棚田、天然の岩のプール。']],
      [['Knuckles → Bentota', '너클스 → 벤토타', 'ナックルズ → ベントタ'], ['Down to Sri Lanka’s water-sports capital for jet skiing, banana boats, windsurfing or snorkelling, and a sunset beach walk.', '스리랑카 수상 스포츠의 중심 벤토타에서 제트스키, 바나나 보트, 윈드서핑, 스노클링과 해질녘 해변 산책.', 'マリンスポーツの町ベントタでジェットスキー、バナナボート、ウィンドサーフィン、シュノーケリング。夕暮れのビーチ散歩。']],
      [['Bentota → Colombo', '벤토타 → 콜롬보', 'ベントタ → コロンボ'], ['A Madu River mangrove safari by boat, then back to Colombo for a farewell dinner.', '보트를 타고 마두 강 맹그로브 사파리를 즐긴 뒤 콜롬보에서 송별 만찬.', 'ボートでマドゥ川のマングローブ・サファリ。コロンボに戻ってお別れディナー。']],
      [['Colombo → departure', '콜롬보 → 출국', 'コロンボ → 出国'], ['A relaxed morning, then transfer to Bandaranaike International Airport.', '여유로운 아침 후 반다라나이케 국제공항으로 이동합니다.', 'ゆったりした朝の後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'golfch', own: true, lbl: { 'Kitulgala': ['end', -8, 18], 'Kandy': ['end', -8, 0] },
    img: 'https://images.unsplash.com/photo-1699394426296-9c549c27fcaf?w=900&h=510&q=75&auto=format&fit=crop', hero: 'https://images.unsplash.com/photo-1699394426296-9c549c27fcaf?w=1600&h=900&q=75&auto=format&fit=crop', fbImg: '', fbHero: '', stockCover: true,
    ptxt: ['USD 1,680', 'USD 1,680', 'USD 1,680'],
    gt: { rows: [[2, 1890, 2340], [4, 1740, 2190], [6, 1680, 1990]], single: 780, lux: [[['Luxury sedan (Mercedes-Benz E-Class / BMW 5 Series)', '럭셔리 세단 (메르세데스 E클래스 / BMW 5시리즈)', 'ラグジュアリーセダン（メルセデスEクラス／BMW 5シリーズ）', 'Luksussedan (Mercedes-Benz E-klasse / BMW 5-serie)', 'סדאן יוקרה (מרצדס E / BMW סדרה 5)'], '1–2', 900], [['Executive luxury MPV (Toyota Alphard / Vellfire)', '이그제큐티브 럭셔리 MPV (토요타 알파드 / 벨파이어)', 'エグゼクティブ高級ミニバン（トヨタ・アルファード／ヴェルファイア）', 'Luksus-MPV (Toyota Alphard / Vellfire)', 'רכב מנהלים מרווח (טויוטה אלפרד / וולפייר)'], '2–4', 1350], [['Full-size luxury SUV (Land Cruiser Prado / V8)', '대형 럭셔리 SUV (랜드크루저 프라도 / V8)', '大型高級SUV（ランドクルーザー・プラド／V8）', 'Stor luksus-SUV (Land Cruiser Prado / V8)', 'רכב שטח יוקרתי גדול (לנד קרוזר פראדו / V8)'], '2–4', 1400]] },
    dur: ['7D / 6N', '7일 / 6박', '7日間 / 6泊'], durL: ['7 days / 6 nights', '7일 / 6박', '7日間 / 6泊'],
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Golf', '골프', 'ゴルフ'],
    name: ['Sri Lanka Championship Golf Experience', '스리랑카 챔피언십 골프 여행', 'スリランカ・チャンピオンシップ・ゴルフ'],
    blurb: ['Three championship 18-hole rounds at Royal Colombo, Victoria (Digana) and Nuwara Eliya, with Kandy and tea country.', '로열 콜롬보, 빅토리아(디가나), 누와라엘리야의 챔피언십 18홀 3라운드에 캔디와 차 산지까지.', 'ロイヤル・コロンボ、ビクトリア（ディガナ）、ヌワラエリヤで選手権18ホール×3ラウンド。キャンディと紅茶の高原も。'],
    intro: ['A private six-night golf tour across three historic championship courses: Royal Colombo Golf Club (est. 1879), the Donald Steel-designed Victoria Golf Resort above the Victoria Reservoir, and Nuwara Eliya Golf Club (est. 1889) in the tea hills. Two nights in each of Colombo, Kandy (Digana) and Nuwara Eliya, in 5-star and heritage hotels, with the Temple of the Tooth and a tea-estate visit between rounds.', '역사 깊은 챔피언십 코스 세 곳을 도는 6박 프라이빗 골프 투어입니다. 1879년 개장한 로열 콜롬보 골프 클럽, 빅토리아 저수지 위 도널드 스틸 설계의 빅토리아 골프 리조트, 차 산지의 누와라엘리야 골프 클럽(1889년 개장)에서 라운드합니다. 콜롬보, 캔디(디가나), 누와라엘리야에서 각 2박하며 5성급·헤리티지 호텔에 머물고, 라운드 사이에 불치사와 차 농장을 방문합니다.', '歴史ある選手権コース3つを巡る6泊のプライベートゴルフツアー。1879年創設のロイヤル・コロンボ・ゴルフクラブ、ビクトリア貯水池を望むドナルド・スティール設計のビクトリア・ゴルフリゾート、紅茶の高原にあるヌワラエリヤ・ゴルフクラブ（1889年創設）でプレーします。コロンボ、キャンディ（ディガナ）、ヌワラエリヤに各2泊、5つ星とヘリテージホテルに滞在し、ラウンドの合間に仏歯寺と紅茶農園を訪れます。'],
    pace: ['Easy to moderate', '여유~보통', 'ゆったり〜標準'], best: ['Golfers and executive groups', '골프 애호가 · 임원 단체', 'ゴルファー・役員グループ'],
    key: ['3 championship 18-hole rounds', '챔피언십 18홀 3라운드', '選手権18ホール×3'],
    route: ['Colombo', 'Kandy', 'Nuwara Eliya', 'Kitulgala', 'Colombo'],
    moments: ['Royal Colombo, Victoria and Nuwara Eliya golf clubs, Temple of the Tooth, tea estate and tasting', '로열 콜롬보·빅토리아·누와라엘리야 골프 클럽, 불치사, 차 농장 견학과 시음', 'ロイヤル・コロンボ、ビクトリア、ヌワラエリヤのゴルフクラブ、仏歯寺、紅茶農園と試飲'],
    hotels: [['Colombo', 'Cinnamon Grand / Shangri-La Colombo'], ['Colombo', 'Cinnamon Grand / Shangri-La Colombo'], ['Kandy', "Victoria Golf Resort chalets / Earl's Regency"], ['Kandy', "Victoria Golf Resort chalets / Earl's Regency"], ['Nuwara Eliya', 'The Grand Hotel / Heritance Tea Factory'], ['Nuwara Eliya', 'The Grand Hotel / Heritance Tea Factory']],
    inc: [
      ['6 nights in 5-star hotels and resorts, sharing a double or twin room', '5성급 호텔·리조트 6박 (더블/트윈 2인 1실)', '5つ星ホテル・リゾート6泊（ダブル／ツイン2名1室）'],
      ['Daily buffet breakfast at all hotels', '모든 호텔 매일 조식 뷔페', '全ホテルで毎日朝食ビュッフェ'],
      ['3 rounds of 18-hole weekday green fees: Royal Colombo, Victoria Golf Resort and Nuwara Eliya Golf Club', '평일 18홀 그린피 3라운드: 로열 콜롬보, 빅토리아 골프 리조트, 누와라엘리야 골프 클럽', '平日18ホールのグリーンフィー3ラウンド：ロイヤル・コロンボ、ビクトリア・ゴルフリゾート、ヌワラエリヤ・ゴルフクラブ'],
      ['Tee times reserved in advance', '티타임 사전 예약', 'ティータイムの事前予約'],
      ['Private air-conditioned vehicle (executive, or the luxury upgrade chosen) with an English-speaking chauffeur-guide', '영어 기사 겸 가이드가 동행하는 전용 에어컨 차량 (이그제큐티브 또는 선택한 럭셔리 업그레이드)', '英語のドライバーガイド付き専用エアコン車（エグゼクティブまたは選択したラグジュアリー車両）'],
      ['VIP airport meet-and-greet; highway tolls, fuel, parking and driver allowances', 'VIP 공항 영접, 고속도로 통행료·연료·주차비·기사 수당', 'VIP空港出迎え、高速料金・燃料・駐車料金・ドライバー手当'],
      ['Bottled mineral water in the vehicle every day', '차량 내 생수 매일 제공', '車内のミネラルウォーター（毎日）'],
      ['All applicable Sri Lankan government taxes and VAT', '스리랑카 정부 세금 및 부가세 전부', 'スリランカの政府税およびVAT']
    ],
    exc: [
      ['International airfare and Sri Lanka ETA / visa fees', '국제선 항공권, 스리랑카 ETA/비자 비용', '国際線航空券、スリランカETA／ビザ代'],
      ['Lunches, dinners and drinks not stated in the itinerary', '일정에 없는 점심·저녁·음료', '旅程にない昼食・夕食・飲み物'],
      ['Caddie fees, golf buggies and club hire', '캐디피, 골프 카트, 클럽 대여', 'キャディ料金、カート、クラブレンタル'],
      ['Weekend and Sri Lankan public-holiday green-fee surcharges (about USD 25–45 per round)', '주말·스리랑카 공휴일 그린피 할증 (라운드당 약 USD 25~45)', '週末・スリランカの祝日のグリーンフィー割増（1ラウンド約USD 25〜45）'],
      ['Entrance tickets to sights (Temple of the Tooth, botanical gardens and others), charged at cost or added on request', '관광지 입장료 (불치사, 식물원 등), 실비 또는 요청 시 추가', '観光地の入場料（仏歯寺、植物園など）、実費または依頼に応じて追加'],
      ['Personal expenses, laundry, spa treatments and tips for chauffeur and caddies', '개인 경비, 세탁, 스파, 기사·캐디 팁', '個人的な費用、洗濯、スパ、ドライバー・キャディへのチップ'],
      ['Travel and medical insurance', '여행자·의료 보험', '旅行・医療保険']
    ],
    tips: [
      ['Caddie about USD 20–30 per round (plus tip), shared buggy about USD 35–50 per round, premium club set about USD 45–65 per round, on advance request.', '캐디 라운드당 약 USD 20~30(팁 별도), 공용 카트 라운드당 약 USD 35~50, 프리미엄 클럽 세트 라운드당 약 USD 45~65 (사전 요청).', 'キャディ1ラウンド約USD 20〜30（チップ別）、共用カート約USD 35〜50、プレミアムクラブセット約USD 45〜65（事前予約）。'],
      ['Tee times depend on course availability and club tournaments at the time of confirmation.', '티타임은 예약 확정 시점의 코스 상황과 클럽 대회 일정에 따라 정해집니다.', 'ティータイムは予約確定時のコースの空きとクラブの大会日程によります。'],
      ['Golf dress code is strictly enforced: collared shirts, tailored golf trousers or shorts and soft-spike shoes.', '골프 복장 규정이 엄격합니다: 깃 있는 셔츠, 골프 바지/반바지, 소프트 스파이크 신발.', 'ゴルフのドレスコードは厳格です：襟付きシャツ、ゴルフ用のパンツ／ショートパンツ、ソフトスパイクシューズ。'],
      ['Peak surcharges may apply 20 Dec – 10 Jan and during the Kandy Esala Perahera.', '12월 20일~1월 10일과 캔디 에살라 페라헤라 기간에는 성수기 할증이 있을 수 있습니다.', '12月20日〜1月10日とキャンディのエサラ・ペラヘラ期間は繁忙期料金がかかる場合があります。'],
      ['Half-board dinners, the hill-country train (Kandy to Nanu Oya) or helicopter transfers between courses can be added.', '하프 보드 석식, 고원 열차(캔디→나누오야), 코스 간 헬리콥터 이동을 추가할 수 있습니다.', 'ハーフボードの夕食、高原列車（キャンディ→ナヌオヤ）、コース間のヘリコプター移動も追加できます。']
    ],
    days: [
      [['Arrival → Colombo', '도착 → 콜롬보', '到着 → コロンボ'], ['VIP meet-and-greet at the airport with your chauffeur-guide, then about 45 minutes on the expressway to a 5-star hotel in Colombo. Optional evening drive past Galle Face Green, Independence Square and the Dutch Hospital precinct.', '공항에서 전담 기사 겸 가이드의 VIP 영접 후 고속도로로 약 45분, 콜롬보의 5성급 호텔로 이동합니다. 원하면 저녁에 골페이스 그린, 독립 광장, 더치 호스피털 지구를 둘러봅니다.', '空港で専属ドライバーガイドがVIPお出迎え。高速道路で約45分、コロンボの5つ星ホテルへ。希望に応じて夕方にゴール・フェイス・グリーン、独立記念広場、ダッチ・ホスピタル地区へ。']],
      [['Royal Colombo Golf Club', '로열 콜롬보 골프 클럽', 'ロイヤル・コロンボ・ゴルフクラブ'], ['Morning round of 18 holes at Royal Colombo (par 71, 6,530 yards), a tree-lined parkland course founded in 1879. Afternoon free, or Geoffrey Bawa’s Number 11, Gangaramaya Temple or One Galle Face.', '1879년 개장한 숲길의 파크랜드 코스 로열 콜롬보(파71, 6,530야드)에서 오전 18홀. 오후는 자유 시간 또는 제프리 바와의 넘버 11, 강가라마야 사원, 원 골페이스 방문.', '1879年創設の並木のパークランドコース、ロイヤル・コロンボ（パー71、6,530ヤード）で午前18ホール。午後は自由行動、またはジェフリー・バワの「ナンバー11」、ガンガラーマ寺院、ワン・ゴール・フェイスへ。']],
      [['Colombo → Kandy', '콜롬보 → 캔디', 'コロンボ → キャンディ'], ['About 3.5–4 hours to the hill capital, stopping at the Peradeniya Botanical Gardens. Evening visit to the Temple of the Tooth during the pooja ceremony and a Kandyan dance show.', '약 3.5~4시간 이동해 고원의 수도 캔디로. 페라데니야 식물원을 들르고, 저녁에는 푸자 의식 중인 불치사와 캔디안 댄스 공연을 봅니다.', '約3.5〜4時間で丘陵の古都キャンディへ。ペラデニヤ植物園に立ち寄り、夕方はプージャの儀式が行われる仏歯寺とキャンディアンダンスを鑑賞。']],
      [['Victoria Golf Resort, Digana', '빅토리아 골프 리조트, 디가나', 'ビクトリア・ゴルフリゾート（ディガナ）'], ['18 holes at Victoria Golf Resort (par 73, 6,933 yards), designed by Donald Steel above the Victoria Reservoir with the Knuckles range behind. Afternoon at the clubhouse, pool or an optional Ayurvedic spa.', '너클스 산맥을 배경으로 빅토리아 저수지 위에 도널드 스틸이 설계한 빅토리아 골프 리조트(파73, 6,933야드)에서 18홀. 오후는 클럽하우스, 수영장 또는 선택 아유르베다 스파.', 'ナックルズ山脈を背に、ビクトリア貯水池を望むドナルド・スティール設計のビクトリア・ゴルフリゾート（パー73、6,933ヤード）で18ホール。午後はクラブハウス、プール、またはアーユルヴェーダ・スパ（任意）。']],
      [['Kandy → Nuwara Eliya', '캔디 → 누와라엘리야', 'キャンディ → ヌワラエリヤ'], ['About 2.5–3 hours up into the tea country. A private tour and master-led tasting at a working tea estate, then Gregory Lake or English high tea at The Grand Hotel.', '약 2.5~3시간 차 산지로 올라갑니다. 운영 중인 차 농장에서 프라이빗 견학과 전문가 시음, 이후 그레고리 호수 산책 또는 그랜드 호텔의 영국식 하이 티.', '約2.5〜3時間で紅茶の高原へ。稼働中の茶園でプライベート見学と専門家による試飲、その後グレゴリー湖の散策かザ・グランドホテルの英国式ハイティー。']],
      [['Nuwara Eliya Golf Club', '누와라엘리야 골프 클럽', 'ヌワラエリヤ・ゴルフクラブ'], ['Morning round at Nuwara Eliya Golf Club (par 71, 6,070 yards), a hill classic founded in 1889 with narrow cypress-lined fairways and fast greens. Afternoon at Hakgala Botanical Garden or by the fire in the club lounge.', '1889년 개장한 고원의 명문 누와라엘리야 골프 클럽(파71, 6,070야드)에서 오전 라운드. 사이프러스가 늘어선 좁은 페어웨이와 빠른 그린. 오후는 학갈라 식물원 또는 클럽 라운지의 벽난로 곁에서.', '1889年創設の高原の名門、ヌワラエリヤ・ゴルフクラブ（パー71、6,070ヤード）で午前のラウンド。糸杉の並ぶ狭いフェアウェイと速いグリーン。午後はハッガラ植物園か、クラブラウンジの暖炉のそばで。']],
      [['Nuwara Eliya → airport', '누와라엘리야 → 공항', 'ヌワラエリヤ → 空港'], ['About 5–5.5 hours down through the Kitulgala rainforest to Bandaranaike International Airport, arriving at least 3 hours before your flight.', '키툴갈라 열대우림을 지나 약 5~5.5시간 내려가 반다라나이케 국제공항에 출발 3시간 전까지 도착합니다.', 'キトゥルガラの熱帯雨林を抜けて約5〜5.5時間、出発の3時間前までにバンダラナイケ国際空港へ。']]
    ]
  },
  {
    id: 'golf', own: true, sample: true, onreq: true, lbl: { 'Hambantota': ['end', -8, 4], 'Yala': ['start', 8, 4] },
    img: 'https://images.unsplash.com/photo-1535132011086-b8818f016104?w=900&h=510&q=75&auto=format&fit=crop', hero: 'https://images.unsplash.com/photo-1535132011086-b8818f016104?w=1600&h=900&q=75&auto=format&fit=crop', fbImg: '', fbHero: '', stockCover: true,
    dur: ['7D / 6N', '7일 / 6박', '7日間 / 6泊'], durL: ['7 days / 6 nights', '7일 / 6박', '7日間 / 6泊'],
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
    theme: ['Golf', '골프', 'ゴルフ'],
    name: ['Grand Golf & Wildlife Experience', '그랜드 골프 & 야생동물 여행', 'グランド・ゴルフ＆ワイルドライフ'],
    blurb: ['Three 18-hole rounds at Victoria, Shangri-La and Royal Colombo, with a seaplane flight, a Yala safari and Galle Fort.', '빅토리아, 샹그릴라, 로열 콜롬보에서 18홀 3라운드. 수상비행기, 얄라 사파리, 갈레 요새까지.', 'ビクトリア、シャングリ・ラ、ロイヤル・コロンボで18ホール×3ラウンド。水上飛行機、ヤーラ・サファリ、ゴール旧市街も。'],
    intro: ['A six-night luxury programme that combines three rounds of golf with a scenic domestic seaplane flight, a Yala National Park safari, cultural visits in Kandy and the UNESCO-listed Galle Fort. Courses range from the hills above the Victoria Reservoir to the tropical coast of Hambantota and the historic fairways of Colombo.', '골프 3라운드에 국내선 수상비행기, 얄라 국립공원 사파리, 캔디 문화 체험, 유네스코 유산 갈레 요새를 더한 6박 럭셔리 프로그램입니다. 빅토리아 저수지를 내려다보는 언덕, 함반토타의 열대 해안, 콜롬보의 역사 깊은 코스에서 라운드합니다.', 'ゴルフ3ラウンドに、国内線の水上飛行機、ヤーラ国立公園サファリ、キャンディの文化体験、世界遺産ゴール旧市街を組み合わせた6泊のラグジュアリープログラム。ビクトリア貯水池を望む丘、ハンバントタの熱帯の海岸、コロンボの歴史あるコースでプレーします。'],
    pace: ['Moderate', '보통', '標準'], best: ['Golfers and incentive groups', '골프 애호가 · 인센티브 단체', 'ゴルファー・報奨旅行'],
    key: ['3 × 18 holes + seaplane', '18홀 3라운드 + 수상비행기', '18ホール×3＋水上飛行機'],
    route: ['Colombo', 'Kandy', 'Hambantota', 'Yala', 'Galle', 'Colombo'],
    moments: ['Victoria, Shangri-La and Royal Colombo golf, seaplane over the hills, Yala safari, Galle Fort', '빅토리아·샹그릴라·로열 콜롬보 골프, 수상비행기, 얄라 사파리, 갈레 요새', 'ビクトリア・シャングリ・ラ・ロイヤル・コロンボでゴルフ、水上飛行機、ヤーラ・サファリ、ゴール旧市街'],
    hotels: [['Kandy', 'Victoria Golf Resort or equivalent'], ['Kandy', 'Victoria Golf Resort or equivalent'], ['Hambantota', 'Shangri-La Hambantota'], ['Hambantota', 'Shangri-La Hambantota'], ['Colombo', 'Galle Face Hotel'], ['Colombo', 'Galle Face Hotel']],
    inc: [
      ['Six nights in the hotels set in the final quotation, with daily breakfast', '최종 견적서의 호텔 6박, 매일 조식', '最終見積もりのホテル6泊、毎日朝食付き'],
      ['Airport transfers and a private air-conditioned vehicle', '공항 송영과 전용 에어컨 차량', '空港送迎と専用エアコン車'],
      ['English-speaking chauffeur-guide or accompanying guide, as agreed', '영어 기사 겸 가이드 또는 동행 가이드 (협의)', '英語のドライバーガイドまたは同行ガイド（要相談）'],
      ['One 18-hole round each at Victoria Golf & Country Resort, Shangri-La Golf & Country Club and Royal Colombo Golf Club', '빅토리아 골프 & 컨트리 리조트, 샹그릴라 골프 & 컨트리 클럽, 로열 콜롬보 골프 클럽 각 18홀 1라운드', 'ビクトリア・ゴルフ＆カントリーリゾート、シャングリ・ラ・ゴルフ＆カントリークラブ、ロイヤル・コロンボ・ゴルフクラブで各18ホール1ラウンド'],
      ['Seaplane (Victoria Reservoir to Hambantota / Weerawila) and Yala jeep safari, only if confirmed in the final quotation', '수상비행기(빅토리아 저수지 → 함반토타/위라윌라)와 얄라 지프 사파리는 최종 견적서에 포함된 경우에만', '水上飛行機（ビクトリア貯水池→ハンバントタ／ウィーラウィラ）とヤーラのジープサファリは最終見積もりに含まれる場合のみ'],
      ['Pinnawala, spice garden, Kandy gem and woodcarving visits, Koggala stilt fishing, Galle Fort and a Colombo city tour, subject to timing', '핀나왈라, 향신료 정원, 캔디 보석·목공예, 코갈라 장대 낚시, 갈레 요새, 콜롬보 시내 관광 (시간에 따름)', 'ピンナワラ、スパイスガーデン、キャンディの宝石・木彫り、コッガラの竿釣り、ゴール旧市街、コロンボ市内観光（時間次第）']
    ],
    exc: [
      ['International air tickets and visa fees', '국제선 항공권, 비자 비용', '国際線航空券、ビザ代'],
      ['Lunches and dinners unless stated', '명시되지 않은 점심·저녁', '記載のない昼食・夕食'],
      ['Golf extras: caddies, carts, club hire and equipment, unless included', '골프 추가 비용: 캐디, 카트, 클럽 대여, 장비 (포함 시 제외)', 'ゴルフ追加費用：キャディ、カート、クラブレンタル、用具（含まれる場合を除く）'],
      ['Seaplane and Yala safari costs unless expressly included in the final quotation', '최종 견적서에 명시되지 않은 수상비행기·얄라 사파리 비용', '最終見積もりに明記されていない水上飛行機・ヤーラ・サファリの費用'],
      ['Tips, travel insurance and personal expenses', '팁, 여행자 보험, 개인 경비', 'チップ、旅行保険、個人的な費用']
    ],
    tips: [
      ['Golf rounds depend on course access and tee-time confirmation. Green fees and golf extras are itemised in the final quotation.', '골프 라운드는 코스 이용과 티타임 확정에 따릅니다. 그린피와 추가 비용은 최종 견적서에 항목별로 표시됩니다.', 'ゴルフはコースの利用とティータイムの確定によります。グリーンフィーと追加費用は最終見積もりに項目別に記載します。'],
      ['The seaplane depends on the operator, weather and approvals. A road transfer is arranged if it does not fly.', '수상비행기는 운항사, 날씨, 승인에 따라 달라지며, 운항하지 않으면 육로로 이동합니다.', '水上飛行機は運航会社、天候、許可によります。運航しない場合は陸路で移動します。'],
      ['Day 5 is a long touring day: an early Yala safari, then Galle and Colombo. Wildlife sightings, including leopards, cannot be guaranteed.', '5일차는 이른 아침 얄라 사파리 후 갈레와 콜롬보로 이동하는 긴 일정입니다. 표범 등 야생동물 관찰은 보장되지 않습니다.', '5日目は早朝のヤーラ・サファリの後、ゴールとコロンボへ移動する長い一日です。ヒョウなど野生動物の観察は保証できません。']
    ],
    days: [
      [['Arrival → Kandy', '도착 → 캔디', '到着 → キャンディ'], ['Meet your representative at the airport and drive to Kandy, with stops at Pinnawala for the elephants and a spice garden in Mawanella if time allows. Depending on arrival, a short visit to Kandy Lake or the Temple of the Tooth.', '공항에서 담당자를 만나 캔디로 이동합니다. 시간이 되면 핀나왈라에서 코끼리를 보고 마와넬라 향신료 정원에 들릅니다. 도착 시간에 따라 캔디 호수나 불치사를 잠시 둘러봅니다.', '空港で担当者と合流し、キャンディへ。時間があればピンナワラでゾウを見て、マワネッラのスパイスガーデンに立ち寄ります。到着時間により、キャンディ湖や仏歯寺を短時間見学します。']],
      [['Victoria Golf · Kandy culture', '빅토리아 골프 · 캔디 문화', 'ビクトリア・ゴルフ · キャンディ文化'], ['18 holes at Victoria Golf & Country Resort above the Victoria Reservoir, then a gem showroom and a traditional woodcarving demonstration, with the Peradeniya Botanical Gardens if time allows.', '빅토리아 저수지를 내려다보는 빅토리아 골프 & 컨트리 리조트에서 18홀을 돈 뒤, 보석 전시장과 전통 목공예 시연을 보고 시간이 되면 페라데니야 식물원에 갑니다.', 'ビクトリア貯水池を望むビクトリア・ゴルフ＆カントリーリゾートで18ホール。その後、宝石店と伝統の木彫り実演、時間があればペラデニヤ植物園へ。']],
      [['Seaplane to Hambantota', '수상비행기로 함반토타', '水上飛行機でハンバントタへ'], ['A scenic seaplane flight from the Victoria Reservoir to Hambantota / Weerawila over the highlands and reservoirs, then on to Shangri-La Hambantota for an afternoon at the resort.', '빅토리아 저수지에서 수상비행기를 타고 고원과 저수지 위를 날아 함반토타/위라윌라로 갑니다. 이어서 샹그릴라 함반토타 리조트에서 오후를 보냅니다.', 'ビクトリア貯水池から水上飛行機で高原と貯水池の上を飛び、ハンバントタ／ウィーラウィラへ。その後シャングリ・ラ・ハンバントタで午後を過ごします。']],
      [['Shangri-La golf & resort', '샹그릴라 골프 & 리조트', 'シャングリ・ラでゴルフ＆リゾート'], ['18 holes on the coastal course of Shangri-La Golf & Country Club, then the beach, pool and spa.', '샹그릴라 골프 & 컨트리 클럽의 해안 코스에서 18홀을 즐긴 뒤 해변, 수영장, 스파에서 쉽니다.', 'シャングリ・ラ・ゴルフ＆カントリークラブの海岸コースで18ホール。その後はビーチ、プール、スパでゆっくり。']],
      [['Yala safari · Galle Fort · Colombo', '얄라 사파리 · 갈레 요새 · 콜롬보', 'ヤーラ・サファリ · ゴール旧市街 · コロンボ'], ['An early 4WD safari in Yala National Park, then west along the coast past the Koggala stilt fishermen to a guided walk in Galle Fort, and on to Colombo.', '이른 아침 얄라 국립공원에서 사륜구동 사파리를 즐긴 뒤, 해안을 따라 코갈라의 장대 낚시꾼을 지나 갈레 요새를 가이드와 걷고 콜롬보로 갑니다.', '早朝、ヤーラ国立公園で4WDサファリ。海岸沿いに西へ進み、コッガラの竿釣りを経てゴール旧市街をガイドと散策し、コロンボへ。']],
      [['Royal Colombo Golf · city tour', '로열 콜롬보 골프 · 시내 관광', 'ロイヤル・コロンボ・ゴルフ · 市内観光'], ['18 holes at the Royal Colombo Golf Club, then a city tour: Galle Face Green, Colombo Fort, Gangaramaya Temple and Beira Lake, Independence Square and Cinnamon Gardens.', '로열 콜롬보 골프 클럽에서 18홀을 돈 뒤 갈레 페이스 그린, 콜롬보 포트, 강가라마야 사원과 베이라 호수, 독립 광장, 시나몬 가든을 둘러봅니다.', 'ロイヤル・コロンボ・ゴルフクラブで18ホール。その後、ゴール・フェイス・グリーン、コロンボ・フォート、ガンガラーマ寺院とベイラ湖、独立広場、シナモンガーデンを巡る市内観光。']],
      [['Departure', '출국', '出国'], ['Breakfast as flight time allows, then a private transfer to Bandaranaike International Airport.', '항공편 시간에 맞춰 조식 후 반다라나이케 국제공항으로 이동합니다.', 'フライト時間に合わせて朝食後、バンダラナイケ国際空港へお送りします。']]
    ]
  },
  {
    id: 'hill', own: true, onreq: true, lbl: { 'Nuwara Eliya': ['end', -8, 4], 'Ella': ['start', 8, 4] },
    img: 'https://images.unsplash.com/photo-1760532511219-c8b7566f90af?w=900&h=510&q=75&auto=format&fit=crop', hero: 'https://images.unsplash.com/photo-1760532511219-c8b7566f90af?w=1600&h=900&q=75&auto=format&fit=crop', stockCover: true, fbImg: 'img/tour-hill.webp', fbHero: 'img/hero-hill.webp',
    dur: ['5D / 4N', '5일 / 4박', '5日間 / 4泊'], durL: ['5 days / 4 nights', '5일 / 4박', '5日間 / 4泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Hill country', '고원 지대', '高原地帯'],
    name: ['Hill Country & Tea Trails', '고원 지대와 차 트레일', '丘陵地帯と紅茶の道'],
    blurb: ['Kandy, tea estates, World’s End at dawn and the blue train to Ella.', '캔디, 다원, 새벽의 월즈 엔드, 엘라행 파란 기차.', 'キャンディ、茶園、夜明けのワールズエンド、エッラへの青い列車。'],
    intro: ['A short, slow-paced trip through the cool hills: the sacred city of Kandy, a working tea factory, a dawn walk to World’s End and the famous train ride to Ella and the Nine Arches Bridge.', '시원한 고원을 천천히 도는 짧은 여행입니다. 성스러운 도시 캔디, 실제 차 공장, 새벽의 월즈 엔드 트레킹, 엘라와 나인 아치 브리지로 가는 유명한 기차 여행을 담았습니다.', '涼しい高原をゆったり巡る短い旅。聖地キャンディ、稼働中の紅茶工場、夜明けのワールズエンド、そしてエッラとナインアーチ橋への名物列車の旅。'],
    pace: ['Easy to moderate', '쉬움~보통', 'やさしい〜標準'], best: ['Short breaks and slow travellers', '짧은 휴가 · 느린 여행', '短い休暇・ゆったり旅'],
    key: ['Blue train ride', '파란 기차 여행', '青い列車の旅'],
    route: ['Colombo', 'Kandy', 'Nuwara Eliya', 'Horton Plains', 'Ella', 'Colombo'],
    moments: ['Temple of the Tooth, tea factory, World’s End, the blue train, Nine Arches Bridge', '불치사, 차 공장, 월즈 엔드, 파란 기차, 나인 아치 브리지', '仏歯寺、紅茶工場、ワールズエンド、青い列車、ナインアーチ橋'],
    hotels: [],
    inc: [['Hotels, private car with chauffeur-guide, and sightseeing as in the itinerary', '호텔, 전용 차량과 기사 겸 가이드, 일정 내 관광', 'ホテル、専用車とドライバーガイド、行程内の観光']],
    exc: [['International flights and visa', '국제선 항공권, 비자', '国際線航空券、ビザ'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['Train seats depend on availability from Sri Lanka Railways.', '열차 좌석은 스리랑카 철도청의 좌석 상황에 따릅니다.', '列車の座席はスリランカ鉄道の空席状況によります。'], ['Bring warm layers for the hills.', '고원 지대를 위해 따뜻한 옷을 준비해 주세요.', '高原用に暖かい服をご用意ください。']],
    days: [
      [['Kandy, the hill capital', '고원의 수도, 캔디', '高原の都キャンディ'], ['The Temple of the Tooth Relic beside Kandy Lake, Sri Lanka’s most sacred temple, and the orchids, spice trees and giant bamboo of the Peradeniya Botanical Garden.', '캔디 호숫가에 있는 스리랑카에서 가장 성스러운 사원 불치사, 그리고 난초와 향신료 나무, 거대한 대나무가 있는 페라데니야 식물원을 찾습니다.', 'キャンディ湖畔にあるスリランカ最高の聖地・仏歯寺と、ランやスパイスの木、巨大な竹のペラデニヤ植物園へ。']],
      [['Into tea country', '차 산지로', '紅茶の里へ'], ['A tea estate and factory to see how a leaf becomes a cup, with a fresh tasting, then a cool-air walk at Gregory Lake in Nuwara Eliya, “Little England”.', '다원과 차 공장에서 찻잎이 차가 되는 과정을 보고 갓 만든 차를 맛본 뒤, ‘리틀 잉글랜드’ 누와라엘리야의 그레고리 호수를 산책합니다.', '茶園と工場で茶葉が紅茶になる工程を見て試飲し、「リトル・イングランド」ヌワラエリヤのグレゴリー湖を散策。']],
      [['World’s End at dawn', '새벽의 월즈 엔드', '夜明けのワールズエンド'], ['An early hike across Horton Plains to World’s End, a 900 m drop with views towards the south coast.', '이른 아침 호튼 플레인스를 걸어 남부 해안까지 보이는 900m 절벽, 월즈 엔드에 오릅니다.', '早朝、ホートン・プレインズを歩き、南海岸まで見渡せる900mの断崖ワールズエンドへ。']],
      [['The famous blue train', '유명한 파란 기차', '名物の青い列車'], ['Board the scenic train at Nanu Oya through the tea hills to Ella, watch a train cross the stone Nine Arches Bridge, and take an easy sunset hike up Little Adam’s Peak.', '나누오야역에서 차밭 언덕을 지나는 기차를 타고 엘라로 갑니다. 돌다리 나인 아치 브리지를 지나는 기차를 보고, 해 질 녘 리틀 아담스 피크에 가볍게 오릅니다.', 'ナヌオヤ駅から茶畑の丘を走る列車でエッラへ。石造りのナインアーチ橋を渡る列車を眺め、夕暮れにリトル・アダムスピークへ軽いハイキング。']],
      [['Waterfalls and onward', '폭포를 지나 다음 여정으로', '滝を経て次の旅へ'], ['Ravana Falls on the way down the hills, then the airport, or carry on to the beach.', '고원을 내려오는 길에 라바나 폭포를 보고 공항으로 가거나 해변으로 이어갑니다.', '高原を下る途中でラーワナ滝に立ち寄り、空港へ。またはビーチへ延長。']]
    ]
  },
  {
    id: 'south', own: true, onreq: true, lbl: { 'Udawalawe': ['end', -8, 4], 'Yala': ['start', 8, 4], 'Tangalle': ['middle', 0, 18] },
    img: 'https://images.unsplash.com/photo-1643896093807-15842d79b128?w=900&h=510&q=75&auto=format&fit=crop', hero: 'https://images.unsplash.com/photo-1643896093807-15842d79b128?w=1600&h=900&q=75&auto=format&fit=crop', stockCover: true, fbImg: 'img/tour-south.webp', fbHero: 'img/hero-south.webp',
    dur: ['6D / 5N', '6일 / 5박', '6日間 / 5泊'], durL: ['6 days / 5 nights', '6일 / 5박', '6日間 / 5泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Wild south', '야생의 남부', '野生の南部'],
    name: ['Wild South & Beaches', '야생의 남부와 해변', '野生の南部とビーチ'],
    blurb: ['Galle Fort, whale watching in Mirissa, Udawalawe elephants and a Yala leopard safari.', '갈레 요새, 미리사 고래 관찰, 우다왈라웨 코끼리, 얄라 표범 사파리.', 'ゴール旧市街、ミリッサのホエールウォッチング、ウダワラウェのゾウ、ヤーラのヒョウ・サファリ。'],
    intro: ['Leopards and waves: the Dutch fort at Galle, a morning at sea with the whales off Mirissa, baby elephants and big herds at Udawalawe, a dawn safari in Yala and a quiet beach day in Tangalle.', '표범과 파도의 여행입니다. 갈레의 네덜란드 요새, 미리사 앞바다의 고래, 우다왈라웨의 아기 코끼리와 코끼리 떼, 얄라의 새벽 사파리, 탕갈레의 조용한 해변을 담았습니다.', 'ヒョウと波の旅。ゴールのオランダ要塞、ミリッサ沖のクジラ、ウダワラウェの子ゾウと群れ、ヤーラの夜明けのサファリ、タンガッラの静かなビーチ。'],
    pace: ['Moderate', '보통', '標準'], best: ['Nature and beach lovers', '자연·해변 애호가', '自然・ビーチ好きの方'],
    key: ['2 safaris + whales', '사파리 2회 + 고래', 'サファリ2回＋クジラ'],
    route: ['Colombo', 'Galle', 'Mirissa', 'Udawalawe', 'Yala', 'Tangalle', 'Colombo'],
    moments: ['Galle Fort, whale watching, Elephant Transit Home, Yala safari, Tangalle beach', '갈레 요새, 고래 관찰, 코끼리 보호소, 얄라 사파리, 탕갈레 해변', 'ゴール旧市街、ホエールウォッチング、ゾウの保護施設、ヤーラ・サファリ、タンガッラのビーチ'],
    hotels: [],
    inc: [['Hotels, private car with chauffeur and jeep safaris, as quoted', '호텔, 전용 차량과 기사, 지프 사파리 (견적에 따름)', 'ホテル、専用車とドライバー、ジープサファリ（見積もりによる）']],
    exc: [['International flights and visa', '국제선 항공권, 비자', '国際線航空券、ビザ'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['Whale watching runs in season and depends on the sea.', '고래 관찰은 시즌에만 운항하며 바다 상황에 따릅니다.', 'ホエールウォッチングはシーズン中のみで、海の状況によります。'], ['Wildlife sightings cannot be guaranteed.', '야생동물 관찰은 보장되지 않습니다.', '野生動物の観察は保証できません。']],
    days: [
      [['Galle Fort', '갈레 요새', 'ゴール旧市街'], ['Ramparts, cafés and a lighthouse inside the Dutch fort at Galle.', '네덜란드 요새 안의 성벽, 카페, 등대를 둘러봅니다.', 'オランダ要塞の城壁、カフェ、灯台を散策。']],
      [['Whales and palm hills', '고래와 야자 언덕', 'クジラとヤシの丘'], ['A morning whale-watching boat from Mirissa harbour (in season), then golden-hour photos at Coconut Tree Hill.', '미리사 항구에서 아침 고래 관찰 보트를 타고(시즌 중), 해 질 녘 코코넛 트리 힐에서 사진을 찍습니다.', 'ミリッサ港から朝のホエールウォッチング（シーズン中）。夕方はココナッツツリーヒルで写真を。']],
      [['Elephants', '코끼리', 'ゾウ'], ['Orphaned baby elephants at feeding time at the Elephant Transit Home, then an afternoon jeep safari among the big herds of Udawalawe.', '코끼리 보호소에서 고아 아기 코끼리의 먹이 시간을 보고, 오후에는 우다왈라웨에서 코끼리 떼 사이로 지프 사파리를 합니다.', 'ゾウの保護施設で孤児の子ゾウの食事時間を見学し、午後はウダワラウェでゾウの群れの中をジープサファリ。']],
      [['Leopard country', '표범의 땅', 'ヒョウの国'], ['A dawn safari in Yala National Park for leopards, elephants and sloth bears.', '새벽에 얄라 국립공원에서 표범, 코끼리, 느림보곰을 찾는 사파리를 합니다.', '夜明けにヤーラ国立公園でヒョウ、ゾウ、ナマケグマを探すサファリ。']],
      [['Beach day', '해변의 하루', 'ビーチの一日'], ['Wide, quiet sand at Tangalle, with nothing to do but swim.', '넓고 조용한 탕갈레 해변에서 수영하며 쉽니다.', '広く静かなタンガッラのビーチで泳いでのんびり。']],
      [['Back to the airport', '공항으로', '空港へ'], ['Transfer to the airport by expressway.', '고속도로로 공항까지 이동합니다.', '高速道路で空港へ。']]
    ]
  },
  {
    id: 'triangle', own: true, onreq: true, lbl: { 'Negombo': ['end', -8, 4], 'Polonnaruwa': ['start', 8, 4], 'Dambulla': ['end', -8, 4] },
    img: 'https://images.unsplash.com/photo-1704797390901-e1d20bd46647?w=900&h=510&q=75&auto=format&fit=crop', hero: 'https://images.unsplash.com/photo-1704797390901-e1d20bd46647?w=1600&h=900&q=75&auto=format&fit=crop', stockCover: true, fbImg: 'img/tour-triangle.webp', fbHero: 'img/hero-triangle.webp',
    dur: ['6D / 5N', '6일 / 5박', '6日間 / 5泊'], durL: ['6 days / 5 nights', '6일 / 5박', '6日間 / 5泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Cultural Triangle', '문화 삼각지대', '文化三角地帯'],
    name: ['Sri Lanka Cultural Triangle', '스리랑카 문화 삼각지대', 'スリランカ文化三角地帯'],
    blurb: ['Dambulla caves, a sunrise climb of Sigiriya, Minneriya elephants, Polonnaruwa and Kandy.', '담불라 동굴, 시기리야 일출 등반, 미네리야 코끼리, 폴론나루와, 캔디.', 'ダンブッラの石窟、シーギリヤの朝日登頂、ミンネリヤのゾウ、ポロンナルワ、キャンディ。'],
    intro: ['A first visit to Sri Lanka in six days: painted cave temples, the 5th-century rock palace of Sigiriya at sunrise, elephant herds in Minneriya, the royal ruins of Polonnaruwa by bicycle and the Temple of the Tooth in Kandy.', '스리랑카 첫 방문을 위한 6일 일정입니다. 벽화가 있는 동굴 사원, 일출의 5세기 바위 궁전 시기리야, 미네리야의 코끼리 떼, 자전거로 도는 폴론나루와 왕궁 유적, 캔디의 불치사를 찾습니다.', '初めてのスリランカに最適な6日間。壁画の石窟寺院、朝日に染まる5世紀の岩の宮殿シーギリヤ、ミンネリヤのゾウの群れ、自転車で巡るポロンナルワの王都遺跡、キャンディの仏歯寺。'],
    pace: ['Moderate', '보통', '標準'], best: ['First-time visitors', '첫 방문객', '初めての方'],
    key: ['Sigiriya at sunrise', '시기리야 일출', '朝日のシーギリヤ'],
    route: ['Colombo', 'Negombo', 'Dambulla', 'Sigiriya', 'Polonnaruwa', 'Kandy', 'Colombo'],
    moments: ['Dambulla caves, Sigiriya, Minneriya safari, Polonnaruwa by bike, Temple of the Tooth', '담불라 동굴, 시기리야, 미네리야 사파리, 자전거 폴론나루와, 불치사', 'ダンブッラ石窟、シーギリヤ、ミンネリヤ・サファリ、自転車でポロンナルワ、仏歯寺'],
    hotels: [],
    inc: [['Hotels, private car with chauffeur-guide, Minneriya jeep safari and sightseeing, as quoted', '호텔, 전용 차량과 기사 겸 가이드, 미네리야 지프 사파리, 관광 (견적에 따름)', 'ホテル、専用車とドライバーガイド、ミンネリヤのジープサファリ、観光（見積もりによる）']],
    exc: [['International flights and visa', '국제선 항공권, 비자', '国際線航空券、ビザ'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['Cover shoulders and knees at temples.', '사원에서는 어깨와 무릎을 가리는 복장이 필요합니다.', '寺院では肩と膝を覆う服装が必要です。'], ['Sigiriya has about 1,200 steps; start early to avoid the heat.', '시기리야는 계단이 약 1,200개입니다. 더위를 피해 일찍 출발합니다.', 'シーギリヤは約1,200段。暑さを避けて早朝に出発します。']],
    days: [
      [['Arrive in Sri Lanka', '스리랑카 도착', 'スリランカ到着'], ['Meet your chauffeur-guide at the airport and spend the first night in Negombo, a beach and lagoon town.', '공항에서 기사 겸 가이드를 만나 해변과 석호의 도시 네곰보에서 첫날 밤을 보냅니다.', '空港でドライバーガイドと合流し、ビーチとラグーンの町ネゴンボで初日の夜を過ごします。']],
      [['Cave temples', '동굴 사원', '石窟寺院'], ['Dambulla Cave Temple: five caves of ancient paintings and Buddha statues.', '고대 벽화와 불상이 있는 다섯 개의 동굴, 담불라 석굴 사원을 찾습니다.', '古代の壁画と仏像が残る5つの石窟、ダンブッラ石窟寺院へ。']],
      [['Lion Rock and elephants', '사자 바위와 코끼리', 'ライオンロックとゾウ'], ['Climb the 5th-century rock palace of Sigiriya at sunrise, then a jeep safari to see the elephant herds of Minneriya.', '일출에 5세기 바위 궁전 시기리야에 오르고, 미네리야에서 지프 사파리로 코끼리 떼를 봅니다.', '朝日とともに5世紀の岩の宮殿シーギリヤに登り、ミンネリヤでジープサファリ。ゾウの群れを観察します。']],
      [['Ancient capital', '고대 왕도', '古都'], ['Cycle between the royal ruins of Polonnaruwa and the Gal Vihara Buddhas.', '자전거를 타고 폴론나루와의 왕궁 유적과 갈 비하라 불상을 둘러봅니다.', '自転車でポロンナルワの王都遺跡とガル・ヴィハーラの仏像を巡ります。']],
      [['Kandy', '캔디', 'キャンディ'], ['The Temple of the Tooth Relic, Sri Lanka’s most sacred temple, and the Peradeniya Botanical Garden.', '스리랑카에서 가장 성스러운 사원 불치사와 페라데니야 식물원을 찾습니다.', 'スリランカ最高の聖地・仏歯寺とペラデニヤ植物園へ。']],
      [['Colombo and departure', '콜롬보와 출국', 'コロンボ・出国'], ['A sea-front walk and street food on Galle Face Green, then the airport.', '갈레 페이스 그린에서 바닷가 산책과 길거리 음식을 즐긴 뒤 공항으로 갑니다.', 'ゴール・フェイス・グリーンで海辺の散歩と屋台料理を楽しみ、空港へ。']]
    ]
  },
  {
    id: 'lkmv', own: true, onreq: true, lbl: { 'Dambulla': ['end', -8, 4] },
    img: 'https://images.unsplash.com/photo-1720530522502-df0adff8143b?w=900&h=510&q=75&auto=format&fit=crop', hero: 'https://images.unsplash.com/photo-1720530522502-df0adff8143b?w=1600&h=900&q=75&auto=format&fit=crop', stockCover: true, fbImg: 'img/tour-lkmv.webp', fbHero: 'img/hero-lkmv.webp',
    dur: ['8D / 7N', '8일 / 7박', '8日間 / 7泊'], durL: ['8 days / 7 nights', '8일 / 7박', '8日間 / 7泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Sri Lanka + Maldives', '스리랑카 + 몰디브', 'スリランカ＋モルディブ'],
    name: ['Sri Lanka + Maldives Island Hop', '스리랑카 + 몰디브 아일랜드 호핑', 'スリランカ＋モルディブ アイランドホップ'],
    blurb: ['Lion Rock, the Temple of the Tooth, then three nights in an overwater villa in the Maldives.', '사자 바위와 불치사를 본 뒤 몰디브 수상 빌라에서 3박.', 'ライオンロックと仏歯寺の後、モルディブの水上ヴィラで3泊。'],
    intro: ['Culture first, then the lagoon: cave temples, Sigiriya at sunrise, an elephant safari and Kandy’s Temple of the Tooth, followed by an 80-minute flight to the Maldives for resort time in South Malé Atoll.', '먼저 문화, 그다음은 석호입니다. 동굴 사원, 일출의 시기리야, 코끼리 사파리, 캔디 불치사를 본 뒤 80분 비행으로 몰디브 남말레 환초의 리조트로 갑니다.', 'まず文化、それからラグーンへ。石窟寺院、朝日のシーギリヤ、ゾウのサファリ、キャンディの仏歯寺の後、80分のフライトでモルディブ南マーレ環礁のリゾートへ。'],
    pace: ['Easy', '쉬움', 'やさしい'], best: ['Honeymooners and couples', '신혼부부 · 커플', 'ハネムーン・カップル'],
    key: ['Overwater villa', '수상 빌라', '水上ヴィラ'],
    route: ['Colombo', 'Dambulla', 'Sigiriya', 'Kandy', 'Colombo'],
    moments: ['Dambulla caves, Sigiriya, Minneriya safari, Temple of the Tooth, Maldives resort', '담불라 동굴, 시기리야, 미네리야 사파리, 불치사, 몰디브 리조트', 'ダンブッラ石窟、シーギリヤ、ミンネリヤ・サファリ、仏歯寺、モルディブのリゾート'],
    hotels: [],
    inc: [['Hotels in Sri Lanka, a Maldives resort chosen with you, the Colombo–Malé flight, transfers and sightseeing, as quoted', '스리랑카 호텔, 함께 고르는 몰디브 리조트, 콜롬보–말레 항공, 이동, 관광 (견적에 따름)', 'スリランカのホテル、一緒に選ぶモルディブのリゾート、コロンボ〜マーレ便、送迎、観光（見積もりによる）']],
    exc: [['International flights to Sri Lanka and visas', '스리랑카행 국제선 항공권, 비자', 'スリランカへの国際線航空券、ビザ'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['The Maldives resort is chosen with you at quotation.', '몰디브 리조트는 견적 시 함께 정합니다.', 'モルディブのリゾートは見積もり時に一緒に決めます。']],
    days: [
      [['Into the Cultural Triangle', '문화 삼각지대로', '文化三角地帯へ'], ['Meet your chauffeur-guide at the airport and visit the painted Dambulla cave temples on the way north.', '공항에서 기사 겸 가이드를 만나 북쪽으로 가는 길에 벽화가 있는 담불라 석굴 사원을 찾습니다.', '空港でドライバーガイドと合流し、北へ向かう途中で壁画のダンブッラ石窟寺院へ。']],
      [['Lion Rock', '사자 바위', 'ライオンロック'], ['A sunrise climb to the palace on Sigiriya rock, then an afternoon elephant safari in Minneriya.', '일출에 시기리야 바위 위 궁전에 오르고, 오후에는 미네리야에서 코끼리 사파리를 합니다.', '朝日とともにシーギリヤの岩の宮殿へ。午後はミンネリヤでゾウのサファリ。']],
      [['Kandy', '캔디', 'キャンディ'], ['The evening ceremony with drums at the Temple of the Tooth Relic.', '불치사에서 북소리가 울리는 저녁 의식을 봅니다.', '仏歯寺で太鼓が響く夕べの儀式を見学。']],
      [['Fly to the Maldives', '몰디브로', 'モルディブへ'], ['An 80-minute flight from Colombo to Malé, then a speedboat to your resort.', '콜롬보에서 말레까지 80분 비행 후 스피드보트로 리조트에 갑니다.', 'コロンボからマーレへ80分のフライト、スピードボートでリゾートへ。'], '4'],
      [['Resort time', '리조트에서', 'リゾートで'], ['Snorkelling, a sandbank picnic and a sunset cruise in South Malé Atoll (resort chosen with you).', '남말레 환초에서 스노클링, 모래톱 피크닉, 선셋 크루즈를 즐깁니다 (리조트는 함께 선택).', '南マーレ環礁でシュノーケリング、砂州でのピクニック、サンセットクルーズ（リゾートは一緒に選びます）。'], '5–7'],
      [['Fly home', '귀국', '帰国'], ['Fly home via Colombo or direct from Malé.', '콜롬보 경유 또는 말레에서 직항으로 귀국합니다.', 'コロンボ経由またはマーレから直行便で帰国。'], '8']
    ]
  },
  {
    id: 'bkk', own: true, onreq: true, abroad: true, credit: 'Photo: Chainwit. / Wikimedia Commons, CC BY 4.0',
    ptxt: ['LKR 175,000', 'LKR 175,000', 'LKR 175,000'], pnote: ['Per person from Colombo, 23–27 December, with a special air fare on SriLankan Airlines direct flights.', '콜롬보 출발 1인 요금, 12월 23~27일, 스리랑카항공 직항 특가 항공 포함.', 'コロンボ発お一人様料金、12月23〜27日、スリランカ航空直行便の特別運賃付き。'],
    img: 'img/tour-bkk.webp', hero: 'img/hero-bkk.webp',
    dur: ['5D / 4N', '5일 / 4박', '5日間 / 4泊'], durL: ['5 days / 4 nights · 23–27 Dec', '5일 / 4박 · 12월 23~27일', '5日間 / 4泊 · 12月23〜27日'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Bangkok · Christmas', '방콕 · 크리스마스', 'バンコク · クリスマス'],
    name: ['Bangkok Christmas Getaway', '방콕 크리스마스 여행', 'バンコク・クリスマスの旅'],
    blurb: ['Temples, a Christmas Eve river cruise and Bangkok’s best malls and markets.', '사원, 크리스마스이브 강 크루즈, 방콕 최고의 쇼핑몰과 시장.', '寺院、クリスマスイブのリバークルーズ、バンコク屈指のモールと市場。'],
    intro: ['A Christmas special from Colombo on SriLankan Airlines direct flights: the Grand Palace and Wat Arun, a dinner cruise on the Chao Phraya on Christmas Eve, and plenty of time for Bangkok’s malls, night markets and street food.', '스리랑카항공 직항으로 떠나는 콜롬보 출발 크리스마스 특가 상품입니다. 왕궁과 왓 아룬, 크리스마스이브 짜오프라야 강 디너 크루즈, 방콕의 쇼핑몰·야시장·길거리 음식을 즐깁니다.', 'スリランカ航空直行便で行く、コロンボ発のクリスマス特別企画。王宮とワット・アルン、クリスマスイブのチャオプラヤー川ディナークルーズ、バンコクのモール・ナイトマーケット・屋台料理を満喫します。'],
    pace: ['Easy', '쉬움', 'やさしい'], best: ['Shoppers and families', '쇼핑 · 가족', 'ショッピング・家族'],
    key: ['Christmas Eve cruise', '크리스마스이브 크루즈', 'クリスマスイブ・クルーズ'],
    route: ['Bangkok'],
    moments: ['Grand Palace, Wat Arun, river dinner cruise, Chatuchak, ICONSIAM', '왕궁, 왓 아룬, 강 디너 크루즈, 짜뚜짝 시장, 아이콘시암', '王宮、ワット・アルン、リバーディナークルーズ、チャトゥチャック、アイコンサイアム'],
    hotels: [],
    inc: [['Return flights Colombo–Bangkok on SriLankan Airlines, hotel, transfers and sightseeing, as quoted', '스리랑카항공 콜롬보–방콕 왕복 항공, 호텔, 이동, 관광 (견적에 따름)', 'スリランカ航空コロンボ〜バンコク往復航空券、ホテル、送迎、観光（見積もりによる）'], ['Ground arrangements can also be booked on their own', '지상 수배만 따로 예약할 수도 있습니다', '地上手配のみのご予約も可能です']],
    exc: [['Visa, travel insurance and personal expenses', '비자, 여행자 보험, 개인 경비', 'ビザ、旅行保険、個人的な費用'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['Departs from Colombo (CMB). The fare is a seasonal special and depends on seat availability.', '콜롬보(CMB) 출발입니다. 시즌 특가 항공권이며 좌석 상황에 따라 달라집니다.', 'コロンボ（CMB）発です。季節限定の特別運賃で、座席状況によります。'], ['Chatuchak Weekend Market is open on weekends only.', '짜뚜짝 주말 시장은 주말에만 엽니다.', 'チャトゥチャック・ウィークエンドマーケットは週末のみの営業です。']],
    days: [
      [['Fly to Bangkok', '방콕으로', 'バンコクへ'], ['Direct flight from Colombo, transfer to the hotel, then the riverside night market and Ferris wheel at Asiatique, lit up for Christmas.', '콜롬보에서 직항으로 도착해 호텔로 이동한 뒤, 크리스마스 조명이 켜진 아시아티크 강변 야시장과 대관람차를 즐깁니다.', 'コロンボから直行便で到着しホテルへ。夜はクリスマスの光に包まれたアジアティークの川沿いナイトマーケットと観覧車へ。'], '1'],
      [['Temples and Christmas Eve on the river', '사원과 강 위의 크리스마스이브', '寺院と川の上のクリスマスイブ'], ['The Grand Palace and the Emerald Buddha, the Reclining Buddha at Wat Pho, a ferry to Wat Arun at sunset, then a Christmas Eve dinner cruise on the Chao Phraya.', '왕궁과 에메랄드 불상, 왓 포의 와불을 보고 해 질 녘 배로 왓 아룬에 간 뒤, 짜오프라야 강에서 크리스마스이브 디너 크루즈를 즐깁니다.', '王宮とエメラルド仏、ワット・ポーの涅槃仏を見学し、夕暮れに船でワット・アルンへ。夜はチャオプラヤー川でクリスマスイブのディナークルーズ。'], '2'],
      [['Christmas Day shopping', '크리스마스 쇼핑', 'クリスマスのショッピング'], ['Siam Paragon, CentralWorld and Platinum Fashion Mall, then an evening street-food walk in Chinatown.', '시암 파라곤, 센트럴월드, 플래티넘 패션몰을 둘러보고 저녁에는 차이나타운에서 길거리 음식을 맛봅니다.', 'サイアム・パラゴン、セントラルワールド、プラチナム・ファッションモールを巡り、夜はチャイナタウンで屋台グルメ。'], '3'],
      [['Markets and malls', '시장과 쇼핑몰', '市場とモール'], ['Thousands of stalls at Chatuchak Weekend Market, then the riverside mega-mall ICONSIAM.', '수천 개의 상점이 있는 짜뚜짝 주말 시장과 강변의 대형 쇼핑몰 아이콘시암에 갑니다.', '数千の店が並ぶチャトゥチャック・ウィークエンドマーケットと、川沿いの巨大モール、アイコンサイアムへ。'], '4'],
      [['Fly home', '귀국', '帰国'], ['Last shopping at MBK Center, then the direct flight back to Colombo.', 'MBK 센터에서 마지막 쇼핑을 하고 직항으로 콜롬보에 돌아갑니다.', 'MBKセンターで最後のショッピングをして、直行便でコロンボへ。'], '5']
    ]
  },
  {
    id: 'dxb', own: true, onreq: true, abroad: true,
    img: 'img/tour-dxb.webp', hero: 'img/hero-dxb.webp',
    dur: ['5D / 4N', '5일 / 4박', '5日間 / 4泊'], durL: ['5 days / 4 nights', '5일 / 4박', '5日間 / 4泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Dubai', '두바이', 'ドバイ'],
    name: ['Dubai City & Desert', '두바이 시티 & 사막', 'ドバイ・シティ＆デザート'],
    blurb: ['Burj Khalifa at sunset, a desert safari and an Abu Dhabi day trip.', '일몰의 부르즈 할리파, 사막 사파리, 아부다비 당일 여행.', '夕暮れのブルジュ・ハリファ、砂漠サファリ、アブダビ日帰り旅行。'],
    intro: ['A family favourite: old Dubai by abra boat, the gold and spice souks, the Burj Khalifa and the Dubai Fountain, a night in the desert dunes and a day in Abu Dhabi at the Sheikh Zayed Grand Mosque.', '가족에게 인기 있는 상품입니다. 아브라 보트로 둘러보는 올드 두바이, 금·향신료 시장, 부르즈 할리파와 두바이 분수, 사막의 밤, 셰이크 자이드 그랜드 모스크가 있는 아부다비 당일 여행을 즐깁니다.', '家族に人気のプラン。アブラ船で巡るオールドドバイ、金とスパイスのスーク、ブルジュ・ハリファとドバイ・ファウンテン、砂漠の夜、シェイク・ザイード・グランドモスクのあるアブダビへの日帰り旅行。'],
    pace: ['Easy', '쉬움', 'やさしい'], best: ['Families', '가족', 'ご家族'],
    key: ['Desert safari', '사막 사파리', '砂漠サファリ'],
    route: ['Dubai', 'Abu Dhabi'],
    moments: ['Dhow cruise, Burj Khalifa, desert camp, Sheikh Zayed Grand Mosque, Palm Jumeirah', '다우 크루즈, 부르즈 할리파, 사막 캠프, 셰이크 자이드 그랜드 모스크, 팜 주메이라', 'ダウ船クルーズ、ブルジュ・ハリファ、砂漠キャンプ、シェイク・ザイード・グランドモスク、パーム・ジュメイラ'],
    hotels: [],
    inc: [['Flights from Colombo (SriLankan, Emirates or flydubai), hotel, transfers, desert safari and sightseeing, as quoted', '콜롬보 출발 항공(스리랑카항공, 에미레이트, 플라이두바이), 호텔, 이동, 사막 사파리, 관광 (견적에 따름)', 'コロンボ発航空券（スリランカ航空、エミレーツ、フライドバイ）、ホテル、送迎、砂漠サファリ、観光（見積もりによる）']],
    exc: [['Visa, travel insurance and personal expenses', '비자, 여행자 보험, 개인 경비', 'ビザ、旅行保険、個人的な費用'], ['Optional Ferrari World tickets, unless quoted', '견적에 없는 경우 페라리 월드 입장권', '見積もりにない場合のフェラーリ・ワールド入場券']],
    tips: [['Departs from Colombo (CMB). Dates are flexible.', '콜롬보(CMB) 출발이며 날짜는 조정할 수 있습니다.', 'コロンボ（CMB）発。日程は調整可能です。'], ['Cover shoulders and knees at the Grand Mosque.', '그랜드 모스크에서는 어깨와 무릎을 가리는 복장이 필요합니다.', 'グランドモスクでは肩と膝を覆う服装が必要です。']],
    days: [
      [['Arrive in Dubai', '두바이 도착', 'ドバイ到着'], ['Transfer to the hotel, then an evening dhow dinner cruise past the Dubai Marina towers.', '호텔로 이동한 뒤 저녁에 두바이 마리나의 빌딩 숲을 지나는 다우 디너 크루즈를 즐깁니다.', 'ホテルへ移動し、夜はドバイ・マリーナの高層ビル群を巡るダウ船ディナークルーズ。'], '1'],
      [['Old Dubai and the tallest tower', '올드 두바이와 가장 높은 빌딩', 'オールドドバイと世界一の塔'], ['Al Fahidi’s wind towers, an abra across Dubai Creek, the gold souk, then the Burj Khalifa at sunset and the Dubai Fountain.', '알 파히디의 바람탑, 아브라를 타고 건너는 두바이 크릭, 금 시장을 보고 해 질 녘 부르즈 할리파와 두바이 분수를 봅니다.', 'アル・ファヒディの風の塔、アブラ船でドバイ・クリークを渡り、ゴールド・スークへ。夕暮れにブルジュ・ハリファとドバイ・ファウンテン。'], '2'],
      [['Desert safari', '사막 사파리', '砂漠サファリ'], ['Dune bashing, a camel ride, henna and a barbecue dinner under the stars.', '모래 언덕 드라이브, 낙타 타기, 헤나, 별 아래 바비큐 저녁을 즐깁니다.', '砂丘ドライブ、ラクダ乗り、ヘナ、星空の下のバーベキューディナー。'], '3'],
      [['Abu Dhabi day trip', '아부다비 당일 여행', 'アブダビ日帰り'], ['The white-marble Sheikh Zayed Grand Mosque, with an optional afternoon at Ferrari World on Yas Island.', '흰 대리석의 셰이크 자이드 그랜드 모스크를 보고, 원하면 오후에 야스 섬 페라리 월드에 갑니다.', '白い大理石のシェイク・ザイード・グランドモスクへ。午後はオプションでヤス島のフェラーリ・ワールドへ。'], '4'],
      [['Palm Jumeirah and fly home', '팜 주메이라와 귀국', 'パーム・ジュメイラと帰国'], ['A photo stop at Palm Jumeirah and Atlantis, then the flight back to Colombo.', '팜 주메이라와 아틀란티스에서 사진을 찍고 콜롬보로 돌아갑니다.', 'パーム・ジュメイラとアトランティスで写真を撮り、コロンボへ帰国。'], '5']
    ]
  },
  {
    id: 'mle', own: true, onreq: true, abroad: true,
    img: 'img/tour-mle.webp', hero: 'img/hero-mle.webp',
    dur: ['5D / 4N', '5일 / 4박', '5日間 / 4泊'], durL: ['5 days / 4 nights', '5일 / 4박', '5日間 / 4泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Maldives', '몰디브', 'モルディブ'],
    name: ['Maldives Honeymoon Escape', '몰디브 허니문', 'モルディブ・ハネムーン'],
    blurb: ['An overwater villa, a sandbank picnic and a sunset dolphin cruise.', '수상 빌라, 모래톱 피크닉, 선셋 돌고래 크루즈.', '水上ヴィラ、砂州ピクニック、サンセット・ドルフィンクルーズ。'],
    intro: ['Four nights in an overwater villa in South Malé Atoll, 80 minutes from Colombo: snorkelling on the house reef, spinner dolphins at sunset, a private sandbank picnic and a short visit to Malé.', '콜롬보에서 80분 거리, 남말레 환초의 수상 빌라에서 4박합니다. 하우스 리프 스노클링, 일몰의 돌고래, 프라이빗 모래톱 피크닉, 말레 시내 방문을 즐깁니다.', 'コロンボから80分、南マーレ環礁の水上ヴィラで4泊。ハウスリーフでのシュノーケリング、夕暮れのイルカ、プライベート砂州でのピクニック、マーレ市内観光を楽しみます。'],
    pace: ['Easy', '쉬움', 'やさしい'], best: ['Honeymooners', '신혼부부', 'ハネムーン'],
    key: ['Overwater villa', '수상 빌라', '水上ヴィラ'],
    route: ['Maldives'],
    moments: ['House reef, dolphin cruise, sandbank picnic, Old Friday Mosque', '하우스 리프, 돌고래 크루즈, 모래톱 피크닉, 올드 프라이데이 모스크', 'ハウスリーフ、ドルフィンクルーズ、砂州ピクニック、オールド・フライデー・モスク'],
    hotels: [],
    inc: [['Return flights Colombo–Malé on SriLankan Airlines, a resort chosen with you, speedboat transfers and excursions, as quoted', '스리랑카항공 콜롬보–말레 왕복 항공, 함께 고르는 리조트, 스피드보트 이동, 투어 (견적에 따름)', 'スリランカ航空コロンボ〜マーレ往復航空券、一緒に選ぶリゾート、スピードボート送迎、ツアー（見積もりによる）']],
    exc: [['Travel insurance and personal expenses', '여행자 보험, 개인 경비', '旅行保険、個人的な費用'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['Departs from Colombo (CMB). The resort is chosen with you at quotation.', '콜롬보(CMB) 출발이며 리조트는 견적 시 함께 정합니다.', 'コロンボ（CMB）発。リゾートは見積もり時に一緒に決めます。']],
    days: [
      [['Fly to paradise', '몰디브로', '楽園へ'], ['An 80-minute flight from Colombo, then a speedboat to your overwater villa.', '콜롬보에서 80분 비행 후 스피드보트로 수상 빌라에 갑니다.', 'コロンボから80分のフライトの後、スピードボートで水上ヴィラへ。'], '1'],
      [['Reef and sunset', '산호초와 일몰', 'サンゴ礁と夕日'], ['Snorkel straight from the villa, then a sunset cruise with spinner dolphins.', '빌라에서 바로 스노클링을 하고, 해 질 녘 돌고래 크루즈를 즐깁니다.', 'ヴィラから直接シュノーケリング、夕暮れはイルカのクルーズへ。'], '2'],
      [['Sandbank picnic', '모래톱 피크닉', '砂州ピクニック'], ['A picnic for two on a strip of white sand in the lagoon.', '석호 한가운데 하얀 모래톱에서 둘만의 피크닉을 즐깁니다.', 'ラグーンの白い砂州で二人だけのピクニック。'], '3'],
      [['Spa and Malé city', '스파와 말레 시내', 'スパとマーレ市内'], ['The 1658 coral-stone Old Friday Mosque and the fish market in Malé.', '1658년에 산호석으로 지은 올드 프라이데이 모스크와 말레 어시장을 둘러봅니다.', '1658年建造のサンゴ石のオールド・フライデー・モスクとマーレの魚市場へ。'], '4'],
      [['Fly home', '귀국', '帰国'], ['Speedboat to the airport and the flight back to Colombo.', '스피드보트로 공항에 가서 콜롬보로 돌아갑니다.', 'スピードボートで空港へ、コロンボへ帰国。'], '5']
    ]
  },
  {
    id: 'sin', own: true, onreq: true, abroad: true,
    img: 'img/tour-sin.webp', hero: 'img/hero-sin.webp',
    dur: ['5D / 4N', '5일 / 4박', '5日間 / 4泊'], durL: ['5 days / 4 nights', '5일 / 4박', '5日間 / 4泊'],
    meals: ['As quoted', '견적에 따름', '見積もりによる'],
    theme: ['Singapore', '싱가포르', 'シンガポール'],
    name: ['Singapore Family Fun', '싱가포르 가족 여행', 'シンガポール・ファミリー旅行'],
    blurb: ['Universal Studios, the Night Safari and Gardens by the Bay.', '유니버설 스튜디오, 나이트 사파리, 가든스 바이 더 베이.', 'ユニバーサル・スタジオ、ナイトサファリ、ガーデンズ・バイ・ザ・ベイ。'],
    intro: ['A school-holiday favourite: the Rain Vortex at Jewel Changi, the Supertree light show, Universal Studios and the S.E.A. Aquarium on Sentosa, the zoo and Night Safari, and the city’s neighbourhoods and skyline.', '방학 시즌 인기 상품입니다. 주얼 창이의 레인 보텍스, 슈퍼트리 조명 쇼, 센토사의 유니버설 스튜디오와 S.E.A. 아쿠아리움, 동물원과 나이트 사파리, 시내 명소와 스카이라인을 즐깁니다.', '学校休暇に人気のプラン。ジュエル・チャンギのレイン・ボルテックス、スーパーツリーの光のショー、セントーサ島のユニバーサル・スタジオとS.E.A.アクアリウム、動物園とナイトサファリ、街並みと夜景を楽しみます。'],
    pace: ['Easy', '쉬움', 'やさしい'], best: ['Families with children', '아이 동반 가족', 'お子さま連れのご家族'],
    key: ['Universal Studios', '유니버설 스튜디오', 'ユニバーサル・スタジオ'],
    route: ['Singapore'],
    moments: ['Jewel Changi, Gardens by the Bay, Universal Studios, Night Safari, Marina Bay Sands SkyPark', '주얼 창이, 가든스 바이 더 베이, 유니버설 스튜디오, 나이트 사파리, 마리나 베이 샌즈 스카이파크', 'ジュエル・チャンギ、ガーデンズ・バイ・ザ・ベイ、ユニバーサル・スタジオ、ナイトサファリ、マリーナベイ・サンズ・スカイパーク'],
    hotels: [],
    inc: [['Flights from Colombo (SriLankan or Singapore Airlines), hotel, transfers and attraction passes, as quoted', '콜롬보 출발 항공(스리랑카항공 또는 싱가포르항공), 호텔, 이동, 명소 입장권 (견적에 따름)', 'コロンボ発航空券（スリランカ航空またはシンガポール航空）、ホテル、送迎、観光施設の入場券（見積もりによる）']],
    exc: [['Visa, travel insurance and personal expenses', '비자, 여행자 보험, 개인 경비', 'ビザ、旅行保険、個人的な費用'], ['Anything not listed in your quotation', '견적서에 없는 모든 항목', '見積もりに記載のないもの']],
    tips: [['Departs from Colombo (CMB). Dates are flexible.', '콜롬보(CMB) 출발이며 날짜는 조정할 수 있습니다.', 'コロンボ（CMB）発。日程は調整可能です。']],
    days: [
      [['Arrive and see the lights', '도착과 야경', '到着と夜景'], ['The Rain Vortex waterfall at Jewel Changi, then the evening light show among the Supertrees at Gardens by the Bay.', '주얼 창이의 레인 보텍스 폭포를 보고 저녁에는 가든스 바이 더 베이의 슈퍼트리 조명 쇼를 봅니다.', 'ジュエル・チャンギのレイン・ボルテックスを見て、夜はガーデンズ・バイ・ザ・ベイのスーパーツリーの光のショーへ。'], '1'],
      [['Sentosa island', '센토사 섬', 'セントーサ島'], ['Rides and shows at Universal Studios Singapore, then the S.E.A. Aquarium.', '유니버설 스튜디오 싱가포르의 놀이기구와 공연을 즐기고 S.E.A. 아쿠아리움에 갑니다.', 'ユニバーサル・スタジオ・シンガポールのアトラクションとショー、その後S.E.A.アクアリウムへ。'], '2'],
      [['Zoo and Night Safari', '동물원과 나이트 사파리', '動物園とナイトサファリ'], ['The open-concept Singapore Zoo, then a tram through the Night Safari.', '울타리 없는 싱가포르 동물원을 보고, 트램을 타고 나이트 사파리를 둘러봅니다.', 'オープンな展示のシンガポール動物園の後、トラムでナイトサファリへ。'], '3'],
      [['City neighbourhoods', '시내 명소', '街歩き'], ['Chinatown, Little India and the view from the Marina Bay Sands SkyPark.', '차이나타운, 리틀 인디아를 둘러보고 마리나 베이 샌즈 스카이파크에서 전망을 즐깁니다.', 'チャイナタウン、リトル・インディアを巡り、マリーナベイ・サンズ・スカイパークから眺望を楽しみます。'], '4'],
      [['Fly home', '귀국', '帰国'], ['Transfer to Changi Airport and the flight back to Colombo.', '창이 공항으로 이동해 콜롬보로 돌아갑니다.', 'チャンギ空港へ移動し、コロンボへ帰国。'], '5']
    ]
  }
  ]
};
window.DT.stock.golfch = window.DT.stock.golf;
