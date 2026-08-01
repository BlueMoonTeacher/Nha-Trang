export type PlanItem = {
  id: string
  time: string
  title: string
  subtitle?: string
  duration?: string
  transport?: string
  description?: string
  tips?: string[]
  action?: '예약' | '문의' | '필수'
  mapQuery?: string
  highlight?: boolean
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
    date: '2026-08-19', dateLabel: '8.19', weekday: '수', theme: '도착', summary: '깜라인 공항 → 시내 호텔',
    items: [
      { id: 'd19-arrive', time: '밤', title: '깜라인 국제공항 도착', subtitle: '수하물 찾고 가족 모두 집합', mapQuery: 'Cam Ranh International Airport' },
      { id: 'd19-pickup', time: '도착 후', title: '르모어 호텔 이동', subtitle: '2인실 3개 · 약 14만원', transport: '픽업 차량', description: '공항에서 호텔까지 단체 픽업 차량으로 이동해 체크인합니다.', tips: ['도깨비·베사자 등 네이버 카페 픽업 업체 비교', '6명과 짐이 모두 들어가는 차량인지 확인'], action: '예약', mapQuery: 'Le More Hotel Nha Trang', highlight: true },
    ],
  },
  {
    date: '2026-08-20', dateLabel: '8.20', weekday: '목', theme: '리조트 데이', summary: '유적 · 맛집 · 아미아나',
    items: [
      { id: 'd20-breakfast', time: '06:00', title: '조식 & 체크아웃', subtitle: '르모어 호텔 · 짐 보관', duration: '약 2시간' },
      { id: 'd20-temple', time: '09:00', title: '포나가르 사원', subtitle: '르모어 호텔에서 차로 약 15분', duration: '1시간 30분', transport: 'Grab', description: '비교적 선선한 오전에 둘러봐요.', tips: ['노출이 적은 얇은 긴 옷 또는 가디건 준비', '입구의 무료 가운 대여 가능'], action: '필수', mapQuery: 'Ponagar Temple Nha Trang' },
      { id: 'd20-lunch', time: '11:00', title: '점심 · 라냐', subtitle: '곱창쌀국수 · 비빔쌀국수 · 넴느엉', duration: '1시간', transport: 'Grab', tips: ['식사권 인터넷 선구매 후 예약'], action: '예약', mapQuery: 'La Nha Nha Trang restaurant' },
      { id: 'd20-coffee', time: '12:00', title: 'CCCP 커피 홍방점', subtitle: '라냐에서 도보 4분', duration: '1시간', transport: '도보', tips: ['반미판 반미 포장 · 도보 1분', '그릭수블라키 치킨랩 포장 · 도보 5분'], mapQuery: 'CCCP Coffee Hong Bang Nha Trang' },
      { id: 'd20-luggage', time: '13:00', title: '호텔에서 짐 찾기', subtitle: '도보 4분 또는 Grab 1분', transport: '도보' },
      { id: 'd20-mart', time: '13:10', title: '롯데마트 장보기', subtitle: '나트랑점 또는 골드코스트점', duration: '약 1시간 20분', transport: 'Grab', description: '선물 아이쇼핑과 판랑 투어용 간식, 숙소에서 마실 음료를 준비해요.', mapQuery: 'Lotte Mart Nha Trang' },
      { id: 'd20-checkin', time: '15:00', title: '아미아나 리조트 체크인', subtitle: '1박 · 약 125만원', duration: '1시간', transport: 'Grab', description: '짐을 풀고 리조트를 한 바퀴 둘러봅니다.', mapQuery: 'Amiana Resort Nha Trang' },
      { id: 'd20-swim', time: '16:00', title: '아미아나 수영', subtitle: '개인풀 또는 공용풀', duration: '1시간 30분', tips: ['래쉬가드 · 암튜브 · 방수 파우치', '공용풀이라면 머드스파 후 갈아입을 옷 챙기기'], action: '필수' },
      { id: 'd20-spa', time: '17:30', title: '노을 보며 머드스파', subtitle: '예상 약 20만원', duration: '1시간', description: '수영 후 타월로 몸만 닦고 바로 이동. 종료 후 샤워와 정리 시간 1시간.', action: '예약', mapQuery: 'Amiana Resort Mud Bath' },
      { id: 'd20-dinner', time: '20:00', title: '저녁 · TOM79', subtitle: '랍스터 해산물 플래터 · 약 30만원', duration: '1시간', transport: 'Grab / 픽업', tips: ['카카오톡 예약 필수', '아미아나 무료 픽업 가능 여부 문의'], action: '문의', mapQuery: 'TOM79 Nha Trang' },
      { id: 'd20-night', time: '21:10', title: '콩카페 & 야간 수영', subtitle: '코코넛 스무디 테이크아웃 후 리조트로', transport: '도보 + Grab', mapQuery: 'Cong Caphe Nha Trang' },
    ],
  },
  {
    date: '2026-08-21', dateLabel: '8.21', weekday: '금', theme: '판랑 투어', summary: '스노클링 · 사막 일몰',
    items: [
      { id: 'd21-breakfast', time: '06:30', title: '조식', subtitle: '아미아나 리조트' },
      { id: 'd21-snorkel', time: '08:00', title: '인공비치 스노클링', subtitle: '물이 맑고 한적한 아침 시간', duration: '2시간', tips: ['구명조끼 무료 대여', '스노클링 장비는 유료 대여 또는 미리 구매', '숙소에 있는 농 모자 활용'], action: '필수' },
      { id: 'd21-checkout', time: '10:00', title: '샤워 · 짐 정리 · 체크아웃', subtitle: '11:30까지', duration: '1시간 30분', description: '체크아웃부터 코이팜 투어 밴에 모든 짐을 싣고 이동합니다.', tips: ['카카오톡 ID khoiphom 추가 후 차량·투어 예약'], action: '예약' },
      { id: 'd21-pizza', time: '12:00', title: '점심 · 피자포피스', subtitle: '치즈 부라타 피자 필수', duration: '1시간', transport: '코이팜 밴', tips: ['구글에서 미리 예약'], action: '예약', mapQuery: 'Pizza 4Ps Nha Trang' },
      { id: 'd21-tour', time: '13:00', title: '양떼목장 & 판랑 사막 투어', subtitle: '사막에서 일몰 감상', duration: '약 7시간', transport: '코이팜 밴', description: '판랑까지 약 2시간 이동 후 사막에서 일몰과 사진 촬영. 윈덤가든까지 약 1시간 30분 이동합니다.', tips: ['뒤축을 잡아주는 샌들 필수', '얇고 긴 옷 추천', '돌아오는 차에서 먹을 간식 준비'], action: '필수', mapQuery: 'Phan Rang sand dunes' },
      { id: 'd21-hotel', time: '20:00', title: '윈덤가든 체크인', subtitle: '배달 저녁 & 자유시간', transport: '코이팜 밴', description: '배달K 앱으로 씀모이가든·안토이·짜오마오의 반쎄오와 짜조를 주문해요.', mapQuery: 'Wyndham Garden Cam Ranh' },
    ],
  },
  {
    date: '2026-08-22', dateLabel: '8.22', weekday: '토', theme: '시내 & 출국', summary: '쇼핑 · 마사지 · 공항',
    items: [
      { id: 'd22-breakfast', time: '06:30', title: '조식 & 자유시간', subtitle: '윈덤가든 · 12시 체크아웃' },
      { id: 'd22-spabag', time: '12:00', title: '궁스파로 이동 · 짐 보관', subtitle: '차로 약 1시간', duration: '1시간', transport: 'Grab / 픽업', tips: ['무료 픽업과 16인승 밴 가능 여부 문의'], action: '문의', mapQuery: 'Gung Spa Nha Trang' },
      { id: 'd22-lunch', time: '13:00', title: '점심 · 만 레스토랑', subtitle: '모닝글로리 · 두부튀김 · 옥돔 · 갈릭새우', duration: '1시간', transport: '도보 3분', mapQuery: 'Man Restaurant Nha Trang' },
      { id: 'd22-souvenir', time: '14:00', title: '키사 수비니어', subtitle: '마그넷 · 티코스터', duration: '30분', transport: '도보 2분', mapQuery: 'Kissa Souvenir Nha Trang' },
      { id: 'd22-coffee', time: '14:30', title: 'CCCP 커피 1호점', subtitle: '척칩 고구마튀김 함께 먹기', duration: '1시간', transport: '도보', mapQuery: 'CCCP Coffee Nha Trang' },
      { id: 'd22-market', time: '15:40', title: '담시장 쇼핑', subtitle: '망고젤리 · 크록스 · 의류', duration: '1시간 20분', transport: 'Grab', tips: ['접이식 장바구니 챙기기'], mapQuery: 'Dam Market Nha Trang' },
      { id: 'd22-mart', time: '17:10', title: '롯데마트 마지막 쇼핑', subtitle: '동선에 따라 가까운 지점 선택', duration: '1시간 10분', transport: 'Grab', tips: ['접이식 장바구니 챙기기'], mapQuery: 'Lotte Mart Nha Trang' },
      { id: 'd22-dinner', time: '18:30', title: '저녁 · 퍼틴 (Phở Thìn)', subtitle: '포한푹에서 변경된 최종 일정', duration: '1시간', transport: 'Grab', description: '에어컨 이슈로 포한푹 대신 퍼틴 체인점에서 쌀국수를 먹습니다.', highlight: true, mapQuery: 'Pho Thin Nha Trang' },
      { id: 'd22-spa', time: '20:00', title: '궁스파 90분 마사지', subtitle: '마사지 후 샤워 · 짐 찾기', duration: '2시간', transport: 'Grab / 도보', tips: ['무료 공항 샌딩 16인승 가능 여부 확인', '샌딩 불가 시 할인 요청'], action: '문의', mapQuery: 'Gung Spa Nha Trang' },
      { id: 'd22-airport', time: '23:00', title: '깜라인 국제공항 도착', subtitle: '가족 모두 수하물과 여권 확인', transport: '스파 샌딩 / 차량', mapQuery: 'Cam Ranh International Airport' },
    ],
  },
]

export type ChecklistGroup = { title: string; emoji: string; items: { id: string; label: string; note?: string; priority?: boolean }[] }

export const checklistGroups: ChecklistGroup[] = [
  { title: '출발 전 예약', emoji: '📌', items: [
    { id: 'book-airport', label: '공항 → 르모어 픽업 차량', note: '6명 + 캐리어, 차량 크기 확인', priority: true },
    { id: 'book-lanha', label: '라냐 식사권 구매 및 예약', priority: true },
    { id: 'book-mud', label: '아미아나 머드스파 예약' },
    { id: 'book-tom79', label: 'TOM79 카카오톡 예약', note: '아미아나 픽업 가능 여부도 문의', priority: true },
    { id: 'book-khoi', label: '코이팜 판랑 투어 밴', note: '카카오톡 ID: khoiphom', priority: true },
    { id: 'book-pizza', label: '피자포피스 구글 예약', priority: true },
    { id: 'book-gung', label: '궁스파 예약 및 차량 문의', note: '픽업·공항샌딩 16인승 가능 여부', priority: true },
  ] },
  { title: '물놀이', emoji: '🏊', items: [
    { id: 'water-rash', label: '래쉬가드 · 수영복' },
    { id: 'water-arm', label: '암튜브' },
    { id: 'water-pouch', label: '휴대폰 방수 파우치' },
    { id: 'water-snorkel', label: '스노클링 장비', note: '현지 유료 대여 가능' },
    { id: 'water-change', label: '공용풀 후 갈아입을 옷' },
  ] },
  { title: '옷 & 소지품', emoji: '🧳', items: [
    { id: 'wear-long', label: '얇은 긴바지 · 가디건', note: '사원과 판랑 투어용' },
    { id: 'wear-sandal', label: '뒤축 있는 샌들', note: '크록스·테바 등', priority: true },
    { id: 'wear-bag', label: '접이식 장바구니' },
    { id: 'wear-sun', label: '선크림 · 선글라스' },
    { id: 'wear-meds', label: '상비약 · 모기기피제' },
    { id: 'wear-adapter', label: '충전기 · 보조배터리' },
  ] },
  { title: '서류 & 앱', emoji: '📱', items: [
    { id: 'doc-passport', label: '여권 · 항공권', priority: true },
    { id: 'doc-insurance', label: '여행자보험' },
    { id: 'app-grab', label: 'Grab 설치 및 카드 등록' },
    { id: 'app-delivery', label: '배달K 앱 설치' },
    { id: 'app-kakao', label: '예약용 카카오톡 채널 추가' },
    { id: 'app-esim', label: 'eSIM 또는 로밍 준비' },
  ] },
]

export const totalScheduleItems = tripDays.reduce((sum, day) => sum + day.items.length, 0)
