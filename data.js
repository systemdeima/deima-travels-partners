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
  lock: { salt: 'WcJxeTIMWQtelFCsGKQrug==', iv: '5K5Rr/hwVOCW6I0/', iter: 250000, ct: 'DV2oR9V3xPE5+9tKsB0sHJPAGe1Q+p1fakazDSZescEj9ausKE/I9+sDWDyRaKcIfBIHpkGOf+ILrVeb+ilJnb1jb4XL6s2XrfTtJxLnb7d8EZShNI8zpsmsWjvbUTtOJozQjJnJOhFG1VEeX/BAwSbGblVW1+LCysGOzKhLv0V/92j4ZrlGty4E/XC2F1yn6LHNU2oticUngC3xOyC4NNM8rwwWMYomaXFkMsGnTeHxD+Nu+IHnelTTxVO0C0VlONRn42vc1RcuLGoG8BC+h8fbVqyth1dUU/EnxlY2RaAfwoM8NNZajAFgPwnZLJ1/kmciygc8ijTJPj5+B7vJKi0OMhvInJEx6+VRcciReQanY1QE3LNFez1VeHb8gkMCgnqVq3qDI8O8vm/VAL3r476DVD+CdX3iMW8V5Xp3hiYxfRAwCK27zkl4jmrkAb4e4Kx4kOAS5tQaevEYWDeH96lVLI+5QTbDWjJuzsS59bXrVzbAub9yesuI6TKHcNf2tKa2075jIz71a2iOiuqRmx9WUuxc+EDkigXMLdqLSJorE+L4QyAhsasepOckh0IPI7HdYMoeQjpKCaBpkWPbB2rObK4WnnPqe7y8U1QFQYS0AkVHB0WFEQNxRKuauHYLWT9anxkAgN28ijfYthIhLJyE97d5CDMwl4KMy7itzm3aXM7FHb1vSebacqT2lDyWbOCxc9/Yyy7LccCSHxY4Rlwylch3Y58JMhaFQJWS0805tkiO7Xf7vkXpP779dZC+OE75Dbl1xw/hTVesxfpfx9tqYb+KFwcoCbmVwNov/UyuZSAcJWkDyVZ4IkIzKzF7sRfi88d62OiobYMmgKRv0WSo0UwHMG8Fdyg1fA1htE2027sQOzjcQvGNg75oycGGH4vJK9QxYwXCFVual9a01YOSntxCkQ14ct8ObaT6tzKgpzQtH8gczavtI6RrqSddCqHETKb5JPMf1FmDLNBe3E/bhyMysX5pw07zFhyvpF+IA0OXTXnbFB9VDK808F+vC61l4cvUsCRxXpmwrUlUS25BQQVX6f/nXr2a7+sh72FKByWUmUU+6a8pUqQsUnlhlbNbEkuJYJI93xwQppWBCJamne7goLAiFbn5Xi0GdorKIHBAUsCFET+T46fhZ8deHKFj1d1gnit22m9aoUCQks5j7D46Q4IvPH5ZcKhRvM8g7EpsXhO+fSgI7gBG/G6N8pgbcaHe8Ma5Jf90WhuLusCTSxrdSLUDqU3W/74qO6nKlSlArj4K0iXP9+VIimiH32QQg/CRf07oQDmBZKa+GdFATYouvuzvnB/SNi/Rmqjw71x8MsDhu2HEKN1XJfKURVoaxzYeyIQVv7zhNGYZp6nJ5X3wGQGbM7mExsFRMA1pUirE7FnptBr6jZvyXyRPAxbWjmXWOP45rGe9v3tHnAQzLfh7GD7+HlrL4tIz6S5W7BSLPKSvf0h7JjIMDXY9jPZTy97d+2ZcfnBHFBR7' },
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
      'Southern Coast': [80.430, 5.970, 'middle', 0, 20], 'Tangalle': [80.797, 6.024, 'start', 8, 12], 'Yala Coast': [81.300, 6.280, 'start', 8, 4], 'Wilpattu': [80.02, 8.45, 'start', 8, 4], 'Udawalawe': [80.88, 6.47, 'end', -8, 4], 'Yala': [81.3, 6.28, 'start', 8, 4], 'Sinharaja': [80.45, 6.4, 'end', -8, 4]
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
    'Wilpattu': ['Wilpattu', '윌파투', 'ウィルパットゥ'], 'Udawalawe': ['Udawalawe', '우다왈라웨', 'ウダワラウェ'], 'Yala': ['Yala', '얄라', 'ヤーラ'], 'Sinharaja': ['Sinharaja', '신하라자', 'シンハラジャ'],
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
    },
    {
      img: 'img/cert-sltda.jpg', holder: 'Deima Great Escapes (Pvt) Ltd',
      issuer: ['Sri Lanka Tourism Development Authority', '스리랑카 관광개발청', 'スリランカ観光開発局'],
      title: ['Travel agency registration (provisional)', '여행사 등록 (임시)', '旅行代理店登録（仮登録）'],
      rows: [
        [['Registration no.', '등록 번호', '登録番号'], ['SLTDA/SQA/PRO/TA/0100', 'SLTDA/SQA/PRO/TA/0100', 'SLTDA/SQA/PRO/TA/0100']],
        [['Registered', '등록일', '登録日'], ['10 March 2022', '2022년 3월 10일', '2022年3月10日']]
      ],
      note: ['Deima Great Escapes is a Deima Group company.', 'Deima Great Escapes는 Deima Group 계열사입니다.', 'Deima Great EscapesはDeima Groupの一員です。']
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
    meals: ['Full board (Ayurvedic)', '전 식사 포함 (아유르베다식)', '3食付き（アーユルヴェーダ食）'],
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
    meals: ['Bed & breakfast', '조식 포함', '朝食付き'],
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
  }
  ]
};
