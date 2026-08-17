export type PlanItem = {
  id: string
  time: string
  title: string
  subtitle?: string
  duration?: string
  transport?: string
  serviceLabel?: '짐 보관' | '짐 찾기'
  description?: string
  tips?: string[]
  action?: '예약' | '문의' | '필수' | '예약완료' | '선택'
  reservationId?: string
  mapQuery?: string
  highlight?: boolean
  memo?: string
  shoppingList?: boolean
}

export type TripDay = {
  date: string
  dateLabel: string
  weekday: string
  theme: string
  summary: string
  items: PlanItem[]
}

export const tripDays: TripDay[] = [
  {
    date: '2026-08-19', dateLabel: '8.19', weekday: '수', theme: '출국', summary: '언양 → 김해공항 → 나트랑',
    items: [
      { id: 'd19-meet', time: '17:00', title: '울산(언양)에서 모두 모이기', subtitle: '여권 · 수하물 · 가족 5명 확인', duration: '약 30분', tips: ['오늘 복장 · 비행기와 실내 이동이 대부분이므로 편한 옷', '출발 전 여권 영문명과 항공권 재확인', '휴대폰 충전과 로밍·eSIM 준비 확인'], action: '필수', mapQuery: 'Eonyang Ulsan' },
      { id: 'd19-drive', time: '17:30', title: '김해공항으로 출발', subtitle: '교통 상황에 따라 17:00~18:00 출발', duration: '약 1시간 30분', transport: '가족 차량', description: '오후 7시 전후 김해공항 도착을 목표로 여유 있게 움직입니다.', mapQuery: 'Gimhae International Airport' },
      { id: 'd19-dinner', time: '19:00', title: '김해공항 도착 & 저녁 식사', subtitle: '출국장 이동 전 간단하고 든든하게', duration: '약 50분', tips: ['교통이 지연되면 식사는 간단한 메뉴로 변경', '식사 후 국제선 체크인 카운터로 바로 이동'], mapQuery: 'Gimhae International Airport International Terminal' },
      { id: 'd19-checkin', time: '20:00', title: '수속 및 탑승 준비', subtitle: '체크인 · 수하물 위탁 · 출국 심사', duration: '약 50분', tips: ['탑승권과 여권은 각자 바로 꺼낼 수 있게 보관', '20:40 전후 탑승구 도착 목표'], action: '필수' },
      { id: 'd19-flight', time: '21:10', title: '김해 → 나트랑 출발', subtitle: '티웨이항공 TW041 · B737-800', duration: '5시간', transport: '직항', description: '김해공항에서 21:10 출발해 다음 날 00:10 깜라인 국제공항에 도착합니다. 출·도착 시간은 각 지역 현지 시각입니다.', action: '예약완료', reservationId: 'flight-outbound' },
    ],
  },
  {
    date: '2026-08-20', dateLabel: '8.20', weekday: '목', theme: '리조트 데이', summary: '유적 · 맛집 · 아미아나',
    items: [
      { id: 'd20-arrive', time: '00:10', title: '깜라인 국제공항 도착', subtitle: '입국 심사 · 수하물 수령', duration: '약 50분', transport: 'TW041', reservationId: 'flight-outbound', mapQuery: 'Cam Ranh International Airport' },
      { id: 'd20-pickup', time: '01:10', title: '르모어 호텔 이동', subtitle: '프라이빗 픽업 차량 · 성인 5명', duration: '약 50분', transport: '예약 픽업', description: '마이리얼트립 공항 픽업 프라이빗 단독 차량으로 르모어 호텔까지 이동합니다.', tips: ['차량 기사 연락처는 바우처에서 확인', '호텔에 늦은 체크인 시간을 미리 공유'], action: '예약완료', reservationId: 'airport-pickup', mapQuery: 'Le More Hotel Nha Trang', highlight: true },
      { id: 'd20-late-checkin', time: '02:00', title: '르모어 체크인 & 취침', subtitle: '2인실 3개 · 약 14만원', description: '짐을 간단히 정리하고 오전 일정 전까지 휴식합니다.', mapQuery: 'Le More Hotel Nha Trang' },
      { id: 'd20-breakfast', time: '06:00', title: '조식 & 체크아웃', subtitle: '르모어 호텔 · 짐 보관', duration: '약 2시간', serviceLabel: '짐 보관' },
      { id: 'd20-temple', time: '09:00', title: '포나가르 사원', subtitle: '르모어 호텔에서 차로 약 15분', duration: '1시간 30분', transport: 'Grab', description: '비교적 선선한 오전에 둘러봐요. 사원·물놀이·머드스파가 이어지므로 너무 짧지 않고 갈아입기 편한 옷과 샌들을 착용해요.', tips: ['어깨와 무릎을 가릴 얇은 긴팔 셔츠·가디건 준비', '너무 짧은 옷은 피하고 갈아입기 쉬운 옷 착용', '입구의 무료 가운 대여 가능'], action: '필수', mapQuery: 'Ponagar Temple Nha Trang', memo: '포나가르 사원 일정이 빨리 끝나면 내려오는 길에 담시장 들렀다가 라냐로!' },
      { id: 'd20-lunch', time: '11:00', title: '점심 · 라냐', subtitle: '식사권 구매 완료 · 5명', duration: '1시간', transport: 'Grab', description: '마이리얼트립에서 라냐 식사권 구매가 확정됐습니다. 곱창쌀국수, 비빔쌀국수와 넴느엉을 맛봐요.', tips: ['이용 전 바우처 사용 방법 확인', '식당 도착 시 모바일 바우처 제시'], action: '예약완료', reservationId: 'lanha-ticket', mapQuery: 'La Nha Nha Trang restaurant' },
      { id: 'd20-coffee', time: '12:00', title: 'CCCP 커피 홍방점', subtitle: '라냐에서 도보 4분', duration: '1시간', transport: '도보', tips: ['반미판 반미 포장 · 도보 1분', '그릭수블라키 치킨랩 포장 · 도보 5분'], mapQuery: 'CCCP Coffee Hong Bang Nha Trang' },
      { id: 'd20-mart', time: '13:00', title: '롯데마트 장보기', subtitle: '나트랑점 또는 골드코스트점 · 캐리어 없이', duration: '약 1시간 10분', transport: 'Grab', description: '캐리어는 호텔에 두고 빈손으로 장봐요. 선물 아이쇼핑과 판랑 투어용 간식, 숙소에서 마실 음료를 준비해요.', tips: ['장보기 리스트에서 살 물건을 미리 보고 체크', '짐은 마트 후에 르모어에서 찾아요'], mapQuery: 'Lotte Mart Nha Trang', shoppingList: true },
      { id: 'd20-luggage', time: '14:20', title: '르모어 호텔에서 짐 찾기', subtitle: '마트 후 들러요 · 14:30~40 출발', duration: '약 10분', transport: 'Grab', serviceLabel: '짐 찾기', description: '장보기를 마친 뒤 르모어에서 캐리어를 찾고, 14:30~14:40에 아미아나로 출발해요.', mapQuery: 'Le More Hotel Nha Trang' },
      { id: 'd20-checkin', time: '15:00', title: '아미아나 리조트 체크인', subtitle: '1박 · 약 125만원', duration: '1시간', transport: 'Grab', description: '짐을 풀고 리조트를 한 바퀴 둘러봅니다.', mapQuery: 'Amiana Resort Nha Trang' },
      { id: 'd20-swim', time: '16:00', title: '아미아나 수영', subtitle: '래쉬가드로 갈아입고 머드스파까지 한 번에', duration: '1시간 30분', description: '숙소에서 래쉬가드로 갈아입고 물놀이 가방에 머드스파 후 입을 옷과 젖은 래쉬가드를 넣을 방수가방을 챙겨 나가요.', tips: ['물놀이 가방 · 갈아입을 옷 · 방수가방/지퍼백 · 방수팩 챙기기', '물놀이 후 수건으로 물기만 닦기', '버기카 좌석에 수건을 깔고 머드스파로 바로 이동', '리조트 공용 타월을 이용하므로 객실 수건은 가져가지 않아도 됨'], action: '필수' },
      { id: 'd20-spa', time: '17:30', title: '노을 보며 머드스파', subtitle: '성인 5명 · 총 3,000,000동', duration: '60분', description: '아미아나 스파 오픈뷰 머드배스 예약이 확정됐습니다. 수영장에서 바로 이동해 스파복으로 갈아입고 이용해요.', tips: ['스파복으로 갈아입을 때 젖은 래쉬가드는 방수가방에 넣기', '머드스파 후 샤워하고 미리 챙긴 옷으로 갈아입기', '숙소에 들러 래쉬가드를 정리하고 화장·머리 등 재정비', '19:45 로비에서 TOM79 픽업 차량 탑승', '변경·취소는 48시간 전까지', '타월·머드복·차·물·과자·스팀·사우나 포함'], action: '예약완료', reservationId: 'amiana-mud', mapQuery: 'Amiana Resort Mud Bath' },
      { id: 'd20-dinner', time: '20:20', title: '저녁 · TOM79', subtitle: '19:45 아미아나 픽업 · 성인 5명', duration: '약 1시간', transport: '무료 왕복 차량', description: '랍스터를 포함한 해산물 식사와 아미아나 리조트 왕복 차량 예약이 확정됐습니다.', tips: ['19:45까지 아미아나 로비에서 대기', '식사 후 아미아나까지 무료 드롭', '픽업 차량은 16인승으로 운영'], action: '예약완료', reservationId: 'tom79', mapQuery: 'TOM79 Nha Trang' },
      { id: 'd20-cong', time: '21:25', title: '콩카페 음료 테이크아웃', subtitle: '코코넛 스무디 등 포장 · TOM79에서 도보 이동', duration: '약 20분', transport: '도보', description: '카페에 오래 머물지 않고 가족이 마실 음료를 포장해 바로 이동해요.', tips: ['주문과 포장만 빠르게 진행', '무료 드롭 차량 기사에게 콩카페 경유 동선을 식사 전에 확인'], mapQuery: 'Cong Caphe Nha Trang' },
      { id: 'd20-night', time: '22:00', title: '아미아나 복귀 & 야간 수영', subtitle: '콩카페 테이크아웃 후 리조트에서 휴식', transport: 'TOM79 무료 차량', tips: ['차량 탑승 위치와 시간을 식사 전에 기사와 확인'], mapQuery: 'Amiana Resort Nha Trang' },
    ],
  },
  {
    date: '2026-08-21', dateLabel: '8.21', weekday: '금', theme: '판랑 투어', summary: '스노클링 · 사막 일몰',
    items: [
      { id: 'd21-breakfast', time: '06:30', title: '조식 & 스노클링 자리 준비', subtitle: '편한 옷 · 라탄백에 물놀이 용품', description: '편한 옷을 입고 라탄백에 래쉬가드와 물놀이 용품을 챙겨 조식당으로 가요.', tips: ['식사 후 바로 인공비치로 이동', '썬베드 2~3개에 라탄백을 올려 가족 자리를 먼저 잡기', '흰 모자와 선글라스도 라탄백에 함께 챙기기'] },
      { id: 'd21-snorkel', time: '08:00', title: '인공비치 스노클링', subtitle: '물이 맑고 한적한 아침 시간', duration: '2시간', description: '썬베드 자리를 잡은 뒤 좁은 탈의실에서 래쉬가드로 갈아입고, 입고 온 옷은 라탄백 안에 보관해요.', tips: ['구명조끼 무료 대여', '다이소 아쿠아슈즈 · 스노클링 마스크 · 촬영용 방수팩', '탈의실이 좁으므로 갈아입을 물건을 미리 분리', '스노클링 후 수건으로 물기만 닦고 버기카로 숙소 이동', '숙소에서 샤워하고 사막 옷으로 갈아입은 뒤 체크아웃 준비'], action: '필수' },
      { id: 'd21-checkout', time: '10:00', title: '샤워 · 짐 정리 · 체크아웃', subtitle: '11:30 코이팜 차량 픽업', duration: '1시간 30분', transport: '예약 픽업', description: '체크아웃 후 코이팜 16인승 차량에 캐리어 5개를 싣고 이동합니다.', action: '예약완료', reservationId: 'khoipham-tour' },
      { id: 'd21-pizza', time: '12:00', title: '점심 · 피자포피스', subtitle: '5명 예약 확정 · 치즈 부라타 피자', duration: '1시간', transport: '코이팜 밴', description: '8월 21일 금요일 낮 12시, 성인 5명 예약이 확정됐습니다.', tips: ['가능하면 실내 창가 자리 요청 메모 완료', '예약자명과 이메일을 입장 전 확인'], action: '예약완료', reservationId: 'pizza4ps', mapQuery: 'Pizza 4Ps Nha Trang' },
      { id: 'd21-tour', time: '13:00', title: '양떼목장 & 판랑 사막 투어', subtitle: '코이팜 코스 2 · 사막 일몰', duration: '약 7시간 30분', transport: '16인승 코이팜 밴', description: '피자포피스 점심 후 양떼목장, 판랑 사막과 지프차 투어, 일몰 감상을 거쳐 윈덤가든에 드롭합니다. 사막 사진이 예쁘게 나오는 옷으로 준비해요.', tips: ['여자 · 흰색 또는 원색 긴 원피스가 사진에 잘 나오지만 모래썰매는 불편할 수 있음', '남자 · 얇은 티셔츠와 반바지, 바람막이 또는 셔츠', '크록스 또는 발목을 잡아주는 샌들 필수', '일몰 시간이라 모자는 선택 · 챙긴다면 강한 바람에 날리지 않는 고정끈 모자', '선글라스 · 마스크 또는 스카프 챙기기', '식사와 관광지 입장료는 현장 개별 부담'], action: '예약완료', reservationId: 'khoipham-tour', mapQuery: 'Phan Rang sand dunes' },
      { id: 'd21-hotel', time: '20:00', title: '윈덤가든 체크인', subtitle: '배달 저녁 & 자유시간', transport: '코이팜 밴', description: '배달K 앱으로 씀모이가든·안토이·짜오마오의 반쎄오와 짜조를 주문해요.', mapQuery: 'Wyndham Garden Cam Ranh' },
    ],
  },
  {
    date: '2026-08-22', dateLabel: '8.22', weekday: '토', theme: '시내 & 출국', summary: '쇼핑 · 마사지 · 공항',
    items: [
      { id: 'd22-breakfast', time: '06:30', title: '조식 & 자유시간', subtitle: '윈덤가든 · 12시 체크아웃', tips: ['오늘 복장 · 시장 쇼핑, 마사지와 귀국 이동에 편한 옷', '마사지 후 갈아입기 쉽고 장시간 이동이 편한 옷 추천'] },
      { id: 'd22-spabag', time: '12:00', title: '궁스파 픽업 · 짐 보관', subtitle: '윈덤가든 출발 · 16인승 예약', duration: '약 1시간', transport: '예약 픽업', serviceLabel: '짐 보관', description: '윈덤가든에서 궁스파까지 픽업 후 캐리어 5개를 마사지가 끝날 때까지 맡깁니다.', tips: ['16인승 업그레이드 추가 220,000동', '당일 카카오톡으로 차량 정보 확인'], action: '예약완료', reservationId: 'gung-spa', mapQuery: 'Gung Spa Nha Trang' },
      { id: 'd22-lunch', time: '13:00', title: '점심 · 만 레스토랑', subtitle: '성인 5명 예약 확정', duration: '1시간', transport: '도보 3분', description: '8월 22일 13시, KIM TAE HYUN 이름으로 예약이 확정됐습니다.', tips: ['카카오톡 예약 대화 캡처 보관', '모닝글로리 · 두부튀김 · 옥돔 · 갈릭새우 추천'], action: '예약완료', reservationId: 'man-restaurant', mapQuery: 'Man Restaurant Nha Trang' },
      { id: 'd22-souvenir', time: '14:00', title: '키사 수비니어', subtitle: '마그넷 · 티코스터', duration: '30분', transport: '도보 2분', mapQuery: 'Kissa Souvenir Nha Trang' },
      { id: 'd22-coffee', time: '14:30', title: 'CCCP 커피 1호점', subtitle: '척칩 고구마튀김 함께 먹기', duration: '1시간', transport: '도보', mapQuery: 'CCCP Coffee Nha Trang' },
      { id: 'd22-market', time: '15:40', title: '담시장 쇼핑', subtitle: '망고젤리 · 크록스 · 의류', duration: '1시간 20분', transport: 'Grab', tips: ['접이식 장바구니 챙기기'], mapQuery: 'Dam Market Nha Trang' },
      { id: 'd22-mart', time: '17:10', title: '롯데마트 마지막 쇼핑', subtitle: '동선에 따라 가까운 지점 선택', duration: '1시간 10분', transport: 'Grab', tips: ['접이식 장바구니 챙기기', '20일에 못 산 물건은 장보기 리스트에서 다시 확인'], mapQuery: 'Lotte Mart Nha Trang', shoppingList: true },
      { id: 'd22-dinner', time: '18:30', title: '저녁 · 퍼틴 (Phở Thìn)', subtitle: '포한푹에서 변경된 최종 일정', duration: '1시간', transport: 'Grab', description: '에어컨 이슈로 포한푹 대신 퍼틴 체인점에서 쌀국수를 먹습니다.', highlight: true, mapQuery: 'Pho Thin Nha Trang' },
      { id: 'd22-spa', time: '20:00', title: '궁스파 로열마사지', subtitle: '성인 5명 · 90분 예약 확정', duration: '2시간', transport: '예약 픽업·공항 샌딩', serviceLabel: '짐 찾기', description: '오전 픽업부터 짐 보관, 오후 8시 마사지, 오후 10시 공항 샌딩까지 예약이 확정됐습니다.', tips: ['마사지 시작 10분 전 도착', '12:00 윈덤 픽업 · 추가 220,000동', '22:00 공항 샌딩 · 추가 250,000동'], action: '예약완료', reservationId: 'gung-spa', mapQuery: 'Gung Spa Nha Trang' },
      { id: 'd22-airport', time: '23:00', title: '깜라인 국제공항 도착', subtitle: '가족 모두 수하물과 여권 확인', transport: '스파 샌딩 / 차량', mapQuery: 'Cam Ranh International Airport' },
    ],
  },
  {
    date: '2026-08-23', dateLabel: '8.23', weekday: '일', theme: '귀가', summary: '김해공항 → 울산(언양)',
    items: [
      { id: 'd23-flight', time: '00:10', title: '나트랑 → 김해 출발', subtitle: '티웨이항공 TW042 · B737-800', duration: '4시간 55분', transport: '직항', description: '깜라인 국제공항에서 00:10 출발해 한국 시각 08:05 김해공항에 도착합니다.', action: '예약완료', reservationId: 'flight-return' },
      { id: 'd23-arrive', time: '08:05', title: '김해국제공항 도착', subtitle: '입국 심사 · 수하물 수령', duration: '약 45분', transport: 'TW042', reservationId: 'flight-return', mapQuery: 'Gimhae International Airport' },
      { id: 'd23-choice', time: '09:00', title: '아침 식사 또는 바로 출발', subtitle: '가족 컨디션에 따라 당일 선택', description: '공항에서 아침을 먹고 천천히 출발하거나, 수하물을 찾은 뒤 곧바로 언양으로 이동합니다.', tips: ['선택 A · 09:00 공항 아침 식사 → 10:00 출발 → 11:30 전후 언양 도착', '선택 B · 09:00 바로 출발 → 10:30 전후 언양 도착', '항공편 지연과 귀국 수속 시간에 따라 유연하게 결정'], action: '선택' },
      { id: 'd23-home', time: '10:30~', title: '울산(언양) 도착 & 해산', subtitle: '첫 해외 가족여행 마무리', duration: '선택에 따라 10:30~11:30', transport: '가족 차량', mapQuery: 'Eonyang Ulsan' },
    ],
  },
]

export type Reservation = {
  id: string
  title: string
  category: string
  date: string
  dateLabel: string
  time: string
  channel: '카카오톡' | 'Google · TableCheck' | '마이리얼트립' | '이메일' | '티웨이항공'
  status: '예약완료'
  party: string
  location: string
  amount?: string
  payment?: string
  transport?: string
  scheduleDay: number
  notes: string[]
}

export const reservations: Reservation[] = [
  {
    id: 'flight-outbound', title: '김해 → 나트랑 항공편', category: '항공', date: '2026-08-19', dateLabel: '8월 19일', time: '21:10 출발 · 다음 날 00:10 도착',
    channel: '티웨이항공', status: '예약완료', party: '총 5명 · 예약 4명 + 1명 분리', location: 'PUS 부산/김해 → CXR 나트랑', transport: 'TW041 · 직항 · B737-800', scheduleDay: 0,
    notes: ['비행시간 5시간', '출발과 도착 시간은 각 지역 현지 시각', '예약번호는 보안을 위해 앱에 표시하지 않고 원본 바우처에서 확인'],
  },
  {
    id: 'airport-pickup', title: '공항 → 르모어 픽업', category: '차량', date: '2026-08-20', dateLabel: '8월 20일', time: '01:10 전후',
    channel: '마이리얼트립', status: '예약완료', party: '성인 5명', location: '깜라인 국제공항 → 르모어 호텔', transport: '프라이빗 단독 차량', scheduleDay: 1,
    notes: ['기사 연락처와 차량 정보는 바우처에서 확인', '공항 도착 후 수하물을 찾고 픽업 기사와 합류'],
  },
  {
    id: 'lanha-ticket', title: '라냐 식사권', category: '식사', date: '2026-08-20', dateLabel: '8월 20일', time: '11:00',
    channel: '마이리얼트립', status: '예약완료', party: '성인 5명', location: '라냐 나트랑', scheduleDay: 1,
    notes: ['모바일 바우처 사용 방법을 방문 전에 확인', '곱창쌀국수 · 비빔쌀국수 · 넴느엉 예정'],
  },
  {
    id: 'amiana-mud', title: '아미아나 머드스파', category: '스파', date: '2026-08-20', dateLabel: '8월 20일', time: '17:30',
    channel: '이메일', status: '예약완료', party: '성인 5명 · 오픈뷰 욕조', location: 'Amiana Spa · Mud Bath', amount: '3,000,000 VND', payment: '현금 · 카드 · 룸차지 가능', scheduleDay: 1,
    notes: ['60분 이용', '변경·취소는 48시간 전까지, 노쇼는 전액 부과', '부분 바다 전망이며 객실 배정은 당일 상황에 따라 결정', '타월 · 머드복 · 차 · 물 · 과자 · 스팀 · 사우나 포함'],
  },
  {
    id: 'tom79', title: 'TOM79 저녁 & 왕복 픽업', category: '식사 · 차량', date: '2026-08-20', dateLabel: '8월 20일', time: '19:45 픽업 · 20:20 식사',
    channel: '카카오톡', status: '예약완료', party: '성인 5명', location: '아미아나 리조트 ↔ TOM79', transport: '16인승 무료 왕복 차량', scheduleDay: 1,
    notes: ['19:45 아미아나 리조트 나트랑 픽업', '20:20 식사 예약', '식사 후 콩카페에서 음료만 테이크아웃 예정', '콩카페 경유와 무료 드롭 탑승 위치는 기사에게 사전 확인', '랍스터 포함 해산물 식사 예정'],
  },
  {
    id: 'pizza4ps', title: '피자포피스 나트랑', category: '식사', date: '2026-08-21', dateLabel: '8월 21일', time: '12:00',
    channel: 'Google · TableCheck', status: '예약완료', party: '성인 5명', location: 'Pizza 4P’s Nha Trang', scheduleDay: 2,
    notes: ['가능하면 실내 창가 자리 요청 메모 완료', '치즈 부라타 피자 주문 예정'],
  },
  {
    id: 'khoipham-tour', title: '코이팜 판랑 사막 투어', category: '투어 · 차량', date: '2026-08-21', dateLabel: '8월 21일', time: '11:30 픽업',
    channel: '카카오톡', status: '예약완료', party: '성인 5명 · 캐리어 5개', location: '아미아나 → 판랑 → 윈덤가든', amount: '3,050,000 VND', payment: '식사·관광지 입장료 별도', transport: '코스 2 · 16인승 차량 · 지프 1대', scheduleDay: 2,
    notes: ['11:30 아미아나 리조트 픽업', '피자포피스 점심 → 양떼목장 → 판랑 사막 및 지프차 → 일몰 → 윈덤가든', '사막 지프 투어 약 45분 포함', '차량 번호는 출발 약 30분 전에 안내'],
  },
  {
    id: 'man-restaurant', title: '만 레스토랑', category: '식사', date: '2026-08-22', dateLabel: '8월 22일', time: '13:00',
    channel: '카카오톡', status: '예약완료', party: '성인 5명', location: 'Man Restaurant Nha Trang', scheduleDay: 3,
    notes: ['KIM TAE HYUN 이름으로 예약', '모닝글로리 · 두부튀김 · 옥돔 · 갈릭새우 예정'],
  },
  {
    id: 'gung-spa', title: '궁스파 마사지 & 차량', category: '스파 · 차량', date: '2026-08-22', dateLabel: '8월 22일', time: '12:00 픽업 · 20:00 마사지 · 22:00 샌딩',
    channel: '카카오톡', status: '예약완료', party: '성인 5명 · 남 2 / 여 3', location: '윈덤가든 → 궁스파 → 깜라인 공항', amount: '차량 추가금 470,000 VND', payment: '예약금 50,000 KRW 입금 완료', transport: '16인승 픽업·샌딩', scheduleDay: 3,
    notes: ['12:00 윈덤가든 픽업 · 16인승 추가 220,000동', '캐리어 5개는 마사지 종료 후까지 보관', '20:00 로열마사지 90분 · 마사지 10분 전 도착', '22:00 공항 샌딩 · 16인승 추가 250,000동', '마사지 예약 시간 변경 불가'],
  },
  {
    id: 'flight-return', title: '나트랑 → 김해 항공편', category: '항공', date: '2026-08-23', dateLabel: '8월 23일', time: '00:10 출발 · 08:05 도착',
    channel: '티웨이항공', status: '예약완료', party: '총 5명', location: 'CXR 나트랑 → PUS 부산/김해', transport: 'TW042 · 직항 · B737-800', scheduleDay: 4,
    notes: ['비행시간 4시간 55분', '출발과 도착 시간은 각 지역 현지 시각', '김해공항 도착 후 아침 식사 여부는 가족 컨디션에 따라 결정', '예약번호는 보안을 위해 앱에 표시하지 않고 원본 바우처에서 확인'],
  },
]

export type ChecklistGroup = { title: string; emoji: string; items: { id: string; label: string; note?: string; priority?: boolean; confirmed?: boolean }[] }

export const checklistGroups: ChecklistGroup[] = [
  { title: '출발 전 예약', emoji: '📌', items: [
    { id: 'book-flight-out', label: '김해 → 나트랑 항공편', note: 'TW041 · 8월 19일 21:10', confirmed: true },
    { id: 'book-flight-return', label: '나트랑 → 김해 항공편', note: 'TW042 · 8월 23일 00:10', confirmed: true },
    { id: 'book-airport', label: '공항 → 르모어 픽업 차량', note: '마이리얼트립 프라이빗 차량 · 5명', confirmed: true },
    { id: 'book-lanha', label: '라냐 식사권 구매', note: '마이리얼트립 예약 확정', confirmed: true },
    { id: 'book-mud', label: '아미아나 머드스파', note: '8월 20일 17:30 · 5명', confirmed: true },
    { id: 'book-tom79', label: 'TOM79 저녁 및 왕복 차량', note: '19:45 픽업 · 20:20 식사 · 5명', confirmed: true },
    { id: 'book-khoi', label: '코이팜 판랑 투어 밴', note: '11:30 픽업 · 코스 2 · 5명', confirmed: true },
    { id: 'book-pizza', label: '피자포피스', note: '8월 21일 12:00 · 5명', confirmed: true },
    { id: 'book-man', label: '만 레스토랑', note: '8월 22일 13:00 · 5명', confirmed: true },
    { id: 'book-gung', label: '궁스파 마사지 및 차량', note: '20:00 마사지 · 픽업·공항샌딩', confirmed: true },
  ] },
  { title: '물놀이', emoji: '🏊', items: [
    { id: 'water-rash', label: '래쉬가드 · 수영복' },
    { id: 'water-wetbag', label: '큰 방수가방 또는 지퍼백', note: '젖은 래쉬가드와 물놀이 용품 보관', priority: true },
    { id: 'water-pouch', label: '스마트폰 방수팩', note: '스노클링 촬영 전 밀폐 상태 확인', priority: true },
    { id: 'water-aquashoes', label: '다이소 아쿠아슈즈' },
    { id: 'water-snorkel', label: '스노클링 마스크', note: '출국 전 착용과 김 서림 방지 확인' },
    { id: 'water-arm', label: '암튜브' },
    { id: 'water-change', label: '머드스파 후 갈아입을 옷', note: '20일 물놀이 가방에 미리 넣기', priority: true },
  ] },
  { title: '햇빛 & 날씨', emoji: '🧢', items: [
    { id: 'sun-glasses', label: '선글라스', note: '21일 라탄백과 사막 가방에 넣기' },
    { id: 'sun-cream', label: '휴대용 선크림', note: '가지고 다니며 수시로 덧바르기', priority: true },
    { id: 'sun-umbrella', label: '미니 우양산' },
    { id: 'sun-hat', label: '모자', note: '사막에서는 고정끈 있는 모자가 편해요' },
    { id: 'wear-long', label: '얇은 긴팔 셔츠·가디건·바람막이', note: '사원, 냉방이 강한 실내와 사막용', priority: true },
  ] },
  { title: '날짜별 옷', emoji: '👕', items: [
    { id: 'wear-day19', label: '19일 · 편한 이동복', note: '비행기와 실내 이동이 대부분' },
    { id: 'wear-day20', label: '20일 · 짧지 않고 갈아입기 편한 옷', note: '사원 → 수영 → 머드스파 · 샌들 착용', priority: true },
    { id: 'wear-day21-women', label: '21일 여자 · 흰색 또는 원색 긴 원피스', note: '사진은 예쁘지만 모래썰매는 불편할 수 있어요' },
    { id: 'wear-day21-men', label: '21일 남자 · 얇은 티셔츠와 반바지', note: '바람막이 또는 셔츠 함께 준비' },
    { id: 'wear-day22', label: '22일 · 편한 옷', note: '시장, 마사지와 귀국 이동용' },
    { id: 'wear-sandal', label: '크록스 또는 EVA 샌들', note: '사막은 발목이나 뒤축을 잡아주는 형태', priority: true },
  ] },
  { title: '기타 소지품', emoji: '🧳', items: [
    { id: 'wear-bag', label: '접이식 장바구니' },
    { id: 'wear-meds', label: '상비약 · 모기기피제' },
    { id: 'wear-adapter', label: '충전기 · 보조배터리' },
  ] },
  { title: '서류 & 앱', emoji: '📱', items: [
    { id: 'doc-passport', label: '여권 · 항공권', priority: true },
    { id: 'doc-insurance', label: '여행자보험' },
    { id: 'doc-travelwallet', label: '트래블월렛 실물카드', note: '카드 활성화 · 비밀번호 · ATM 한도 확인', priority: true },
    { id: 'money-vnd', label: '베트남 동 나눠서 환전', note: '목표 3,000만 동 · 환율을 보며 분할 충전', priority: true },
    { id: 'app-grab', label: 'Grab 설치 및 카드 등록' },
    { id: 'app-delivery', label: '배달K 앱 설치' },
    { id: 'app-kakao', label: '예약용 카카오톡 채널 추가' },
    { id: 'app-esim', label: 'eSIM 또는 로밍 준비' },
  ] },
]

export type ShoppingItem = {
  id: string
  name: string
  localName: string
  hint: string
  image: string
  badge?: string
}

export type ShoppingGroup = {
  id: string
  title: string
  note?: string
  items: ShoppingItem[]
}

export const lotteMartGroups: ShoppingGroup[] = [
  {
    id: 'gifts', title: '선물 · 기념품',
    items: [
      { id: 'shop-colgate', name: '콜게이트 하트치약', localName: 'Colgate Max Fresh Rainbow Fresh', hint: 'Heart Cooling Crystals가 들어 있는 100g 튜브. 복숭아·베리 등 향도 같이 봐요.', image: 'shopping/colgate-heart.jpg' },
      { id: 'shop-bapchien', name: '밥찌엔 옥수수과자', localName: 'Bắp chiên', hint: '바삭한 튀긴 옥수수. 헝끄엉(Hùng Cường) 등 노란 봉지로 찾아요.', image: 'shopping/bap-chien.jpg' },
      { id: 'shop-mango', name: '망고젤리', localName: 'HB Hoa Binh · Kẹo dẻo xoài bóc vỏ', hint: '껍질 벗기는 망고젤리. 개별 포장이라 나눠 먹기 좋아요.', image: 'shopping/mango-jelly.jpg' },
      { id: 'shop-coconut', name: '남프엉 커피맛 코코넛칩', localName: 'Nam Phương Bakery · Mứt dừa vị cà phê', hint: '크라프트 봉지에 초록 라벨. 남프엉 매장 제품이에요.', image: 'shopping/coconut-chips.jpg' },
      { id: 'shop-macadamia', name: '뷰모리 마카다미아', localName: 'Viewmory · Vietnam Nuts Maccadamia 500g', hint: 'VIETNAM NUTS라고 적힌 500g 파우치예요.', image: 'shopping/macadamia.jpg' },
      { id: 'shop-jam', name: '골든팜 과일청', localName: 'Golden Farm Sinh tố xoài', hint: '망고 스무디 베이스. 덜 달고 과육이 많아요. 탄산수 에이드·하이볼·요거트에 쓰고, 패션프루트도 좋아요. 작은 사이즈로.', image: 'shopping/golden-farm.jpg' },
      { id: 'shop-ricepaper', name: '얇은 라이스 페이퍼', localName: 'Bánh tráng mỏng', hint: '월남쌈용 아주 얇은 원형 쌀종이. mỏng이라고 적힌 것을 고르세요.', image: 'shopping/rice-paper.jpg' },
    ],
  },
  {
    id: 'beer', title: '리조트 맥주',
    note: '사이공 스페셜 6캔 + 라루 또는 333 6캔 정도가 적당해요. 24캔 박스까지는 안 사도 돼요.',
    items: [
      { id: 'shop-saigon', name: '사이공 스페셜', localName: 'Saigon Special 4.9%', hint: '1순위. 여행 왔다는 느낌이 나고 도수 4.9%라 무난해요.', image: 'shopping/saigon-special.jpg', badge: '1순위' },
      { id: 'shop-larue', name: '라루', localName: 'Larue 4.2%', hint: '조금 더 가볍게 마시기 좋아요.', image: 'shopping/larue.jpg' },
      { id: 'shop-333', name: '333 맥주', localName: '333 · Ba Ba Ba 4.3%', hint: '베트남 클래식 느낌이에요.', image: 'shopping/beer-333.jpg' },
      { id: 'shop-tiger', name: '타이거', localName: 'Tiger Beer', hint: '익숙한 맛이 필요하면 이것도 있어요.', image: 'shopping/tiger-beer.jpg' },
    ],
  },
  {
    id: 'drinks', title: '리조트 음료',
    note: 'C2는 베트남에서 한두 번 마셔볼 만하고, 더 시원한 맛은 Freeze 레몬민트예요.',
    items: [
      { id: 'shop-c2', name: 'C2 레몬 녹차', localName: 'C2 Green Tea Lemon', hint: '베트남에서 한두 번 마셔볼 만한 병음료예요.', image: 'shopping/c2-lemon.jpg' },
      { id: 'shop-c2freeze', name: 'C2 프리즈 레몬민트', localName: 'C2 Freeze Lemon Mint', hint: '더 시원한 맛을 좋아하면 이쪽으로.', image: 'shopping/c2-freeze.jpg' },
    ],
  },
  {
    id: 'desert', title: '사막 투어',
    note: '초콜릿·크림 과자는 녹거나 질척해질 수 있어요. 말린 과일·크래커·누룽지 위주로 가져가요.',
    items: [
      { id: 'shop-pocari', name: '포카리 스웨트', localName: 'Pocari Sweat 500ml', hint: '사막에서 이온음료가 꽤 유용해요.', image: 'shopping/pocari.jpg' },
      { id: 'shop-revive', name: '리바이브', localName: 'Revive 500ml', hint: '현지에서 흔한 이온음료예요.', image: 'shopping/revive.jpg' },
      { id: 'shop-water', name: '생수 작은 병', localName: 'Aquafina / Lavie 500ml', hint: '들고 다니기 편한 500ml로 챙기세요.', image: 'shopping/water-bottles.jpg' },
      { id: 'shop-driedmango', name: '말린 망고', localName: 'Xoài sấy dẻo · Choice L Fruit Joy', hint: '젤리와 달라서 안 녹고 이동 중 먹기 좋아요.', image: 'shopping/dried-mango.jpg', badge: '사막 강추' },
    ],
  },
  {
    id: 'snacks', title: '간식 · 비상식량',
    items: [
      { id: 'shop-banana', name: '비나밋 바나나칩', localName: 'Vinamit chuối sấy', hint: '무가당 말린 바나나도 좋아요. 과자보다 든든하고 가방에 넣기 편해요.', image: 'shopping/banana-chips.jpg' },
      { id: 'shop-comchay', name: '누룽지 고기후레이크', localName: 'Cơm cháy chà bông', hint: '짭짤하고 바삭해서 투어 간식과 맥주 안주 둘 다 좋아요.', image: 'shopping/com-chay.jpg' },
      { id: 'shop-gery', name: '게리 치즈 크래커', localName: 'Gery Cheese Cracker', hint: '달달짭짤해서 차 안에서 먹기 좋아요.', image: 'shopping/gery-cheese.jpg' },
      { id: 'shop-tantan', name: '떤떤 마늘고추 땅콩', localName: 'Tân Tân đậu phộng tỏi ớt', hint: '맥주 안주 강추. 사이공 맥주랑 잘 맞아요.', image: 'shopping/tan-tan-peanuts.jpg', badge: '맥주 안주' },
      { id: 'shop-bento', name: '벤토 매운 오징어', localName: 'Bento squid snack 18g', hint: '리조트에서 맥주랑 먹기 좋아요. 작은 포장이라 맛별로 몇 개 사도 부담 없어요.', image: 'shopping/bento-squid.jpg' },
      { id: 'shop-oishi', name: '오시시 매운 새우과자', localName: 'Oishi snack tôm', hint: '현지에서 흔한 과자 하나 넣고 싶을 때. 작은 포장이 야외에도 편해요.', image: 'shopping/oishi-shrimp.jpg' },
      { id: 'shop-vifon', name: '비폰 소고기 쌀국수 컵', localName: 'Vifon phở bò ly', hint: '밤에 출출할 때 비상식량. 뜨거운 물만 있으면 되고 2~3개면 충분해요.', image: 'shopping/vifon-pho.jpg' },
    ],
  },
]

export const lotteMartList = lotteMartGroups.flatMap((group) => group.items)

export const lotteMartCartNote = {
  title: '가족 5명 장바구니 예시',
  lines: [
    '맥주 10~12캔 · 사이공 스페셜 6 + 라루 또는 333 6',
    'C2 4~5병',
    '사막용 물 + 포카리 또는 리바이브',
    '말린 망고 2봉 · 바나나칩 1~2봉 · 누룽지과자 2봉',
    'Gery 2개 · 마늘고추 땅콩 1통 · Bento 몇 봉 · Vifon 2개',
  ],
  caution: '사막에는 초콜릿·크림 과자는 빼고, 말린 과일·크래커·누룽지 위주로 가져가세요.',
}

export const totalScheduleItems = tripDays.reduce((sum, day) => sum + day.items.length, 0)

export const confirmedChecklistState = Object.fromEntries(
  checklistGroups.flatMap((group) => group.items.filter((item) => item.confirmed).map((item) => [item.id, true])),
)
