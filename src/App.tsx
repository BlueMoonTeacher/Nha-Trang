import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownUp, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronRight,
  Banknote, CircleAlert, Clock3, Cloud, CloudRain, CreditCard, Download, ExternalLink, Home, Info,
  Landmark, Luggage, Mail, MapPin, MessageCircle, Navigation, Plane, ReceiptText,
  PiggyBank, RefreshCw, ShieldCheck, ShoppingBasket, Sparkles, StickyNote, Tags, TicketCheck, Users, Umbrella, WalletCards, Wind, X,
} from 'lucide-react'
import { checklistGroups, confirmedChecklistState, lotteMartCartNote, lotteMartGroups, lotteMartList, reservations, totalScheduleItems, tripDays, type PlanItem, type Reservation } from './data'

type Tab = 'home' | 'schedule' | 'bookings' | 'checklist' | 'prices' | 'tools'
const PRIVATE_BUDGET_ROUTE_KEY = 'sJgohu0DXbjJ_lLK'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

type WeatherData = {
  current: { temperature_2m: number; apparent_temperature: number; relative_humidity_2m: number; wind_speed_10m: number; weather_code: number }
  daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[] }
}

type RateData = { date: string; rate: number }

const tabItems: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'schedule', label: '일정', icon: CalendarDays },
  { id: 'bookings', label: '예약', icon: TicketCheck },
  { id: 'checklist', label: '준비물', icon: CheckCircle2 },
  { id: 'prices', label: '시세', icon: Tags },
  { id: 'tools', label: '현지도구', icon: WalletCards },
]

const weatherLabel = (code: number) => {
  if (code === 0) return '맑음'
  if (code <= 3) return '구름 조금'
  if (code <= 48) return '안개'
  if (code <= 67) return '비'
  if (code <= 82) return '소나기'
  return '뇌우 가능'
}

function WeatherMiniIcon({ code }: { code?: number }) {
  return code !== undefined && code >= 51 ? <CloudRain size={20} /> : <Cloud size={20} />
}

const transportTone = (transport: string) => {
  if (/grab/i.test(transport)) return 'grab'
  if (/예약|픽업|샌딩|코이팜|16인승|TOM79|궁스파/.test(transport)) return 'reserved'
  if (/도보/.test(transport)) return 'walk'
  if (/직항|TW0/.test(transport)) return 'flight'
  return 'default'
}

const formatNumber = (value: number) => new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(value)

const formatVndReading = (value: number) => {
  if (!value) return '금액을 입력하세요'
  if (value >= 10000) return `${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 }).format(value / 10000)}만 동`
  return `${formatNumber(value)}동`
}

const formatKrwReading = (value: number) => {
  if (!value) return '금액을 입력하세요'
  if (value >= 10000) return `${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 }).format(value / 10000)}만원`
  return `${formatNumber(value)}원`
}

function App() {
  const [showPrivateBudget] = useState(() => new URLSearchParams(window.location.search).get('budget') === PRIVATE_BUDGET_ROUTE_KEY)
  const [activeTab, setActiveTab] = useState<Tab>(() => {
    const params = new URLSearchParams(window.location.search)
    const requested = params.get('tab')
    if (tabItems.some((item) => item.id === requested)) return requested as Tab
    return params.get('budget') === PRIVATE_BUDGET_ROUTE_KEY ? 'tools' : 'home'
  })
  const [selectedDay, setSelectedDay] = useState(() => {
    const requestedDay = Number(new URLSearchParams(window.location.search).get('day'))
    return requestedDay >= 1 && requestedDay <= tripDays.length ? requestedDay - 1 : 0
  })
  const [selectedItem, setSelectedItem] = useState<PlanItem | null>(null)
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(() => {
    const bookingId = new URLSearchParams(window.location.search).get('booking')
    return reservations.find((reservation) => reservation.id === bookingId) ?? null
  })
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try { return { ...confirmedChecklistState, ...JSON.parse(localStorage.getItem('nha-trang-checklist') || '{}') } } catch { return { ...confirmedChecklistState } }
  })
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [weatherError, setWeatherError] = useState(false)
  const [rate, setRate] = useState<RateData | null>(null)
  const [rateError, setRateError] = useState(false)
  const [vndAmount, setVndAmount] = useState(100000)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  const [showInstallHelp, setShowInstallHelp] = useState(false)
  const [showShoppingList, setShowShoppingList] = useState(false)
  const [bought, setBought] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('nha-trang-shopping') || '{}') } catch { return {} }
  })

  const checklistTotal = checklistGroups.reduce((sum, group) => sum + group.items.length, 0)
  const checklistDone = Object.values(checked).filter(Boolean).length
  const reservationItems = checklistGroups[0].items
  const reservationDone = reservationItems.filter((item) => checked[item.id]).length

  useEffect(() => {
    localStorage.setItem('nha-trang-checklist', JSON.stringify(checked))
  }, [checked])

  useEffect(() => {
    localStorage.setItem('nha-trang-shopping', JSON.stringify(bought))
  }, [bought])

  const toggleBought = (id: string) => setBought((prev) => ({ ...prev, [id]: !prev[id] }))

  const loadWeather = async () => {
    setWeatherError(false)
    try {
      const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=12.2451&longitude=109.1943&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FBangkok&forecast_days=7')
      if (!response.ok) throw new Error('weather')
      setWeather(await response.json())
    } catch { setWeatherError(true) }
  }

  const loadRate = async () => {
    setRateError(false)
    try {
      const response = await fetch('https://api.frankfurter.dev/v2/rate/VND/KRW')
      if (!response.ok) throw new Error('rate')
      const data = await response.json()
      setRate({ date: data.date, rate: data.rate })
    } catch { setRateError(true) }
  }

  useEffect(() => { void loadWeather(); void loadRate() }, [])

  useEffect(() => {
    const capturePrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as BeforeInstallPromptEvent)
    }
    const installed = () => { setIsInstalled(true); setInstallPrompt(null) }
    window.addEventListener('beforeinstallprompt', capturePrompt)
    window.addEventListener('appinstalled', installed)
    return () => {
      window.removeEventListener('beforeinstallprompt', capturePrompt)
      window.removeEventListener('appinstalled', installed)
    }
  }, [])

  const countdown = useMemo(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const start = new Date('2026-08-19T00:00:00')
    return Math.ceil((start.getTime() - today.getTime()) / 86400000)
  }, [])

  const nextTodo = reservationItems.find((item) => !checked[item.id])

  const goTab = (tab: Tab) => {
    setActiveTab(tab)
    const params = new URLSearchParams()
    if (tab !== 'home' || showPrivateBudget) params.set('tab', tab)
    if (showPrivateBudget) params.set('budget', PRIVATE_BUDGET_ROUTE_KEY)
    const query = params.toString()
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openMap = (query: string) => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer')
  const installApp = async () => {
    if (!installPrompt) { setShowInstallHelp((current) => !current); return }
    await installPrompt.prompt()
    const choice = await installPrompt.userChoice
    if (choice.outcome === 'accepted') setInstallPrompt(null)
  }

  return (
    <div className="app-shell">
      <main>
        {activeTab === 'home' && <HomeView countdown={countdown} weather={weather} checklistDone={checklistDone} checklistTotal={checklistTotal} reservationDone={reservationDone} reservationTotal={reservationItems.length} nextTodo={nextTodo?.label} checked={checked} toggleCheck={(id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }))} goTab={goTab} setSelectedDay={setSelectedDay} isInstalled={isInstalled} showInstallHelp={showInstallHelp} installApp={installApp} />}
        {activeTab === 'schedule' && <ScheduleView selectedDay={selectedDay} setSelectedDay={setSelectedDay} setSelectedItem={setSelectedItem} setSelectedReservation={setSelectedReservation} openMap={openMap} openShopping={() => setShowShoppingList(true)} />}
        {activeTab === 'bookings' && <BookingsView setSelectedReservation={setSelectedReservation} showSchedule={(day) => { setSelectedDay(day); goTab('schedule') }} />}
        {activeTab === 'checklist' && <ChecklistView checked={checked} setChecked={setChecked} total={checklistTotal} done={checklistDone} />}
        {activeTab === 'prices' && <PriceGuideView rate={rate} />}
        {activeTab === 'tools' && <ToolsView weather={weather} weatherError={weatherError} refreshWeather={loadWeather} rate={rate} rateError={rateError} refreshRate={loadRate} amount={vndAmount} setAmount={setVndAmount} showPrivateBudget={showPrivateBudget} />}
      </main>

      <nav className="bottom-nav" aria-label="주요 메뉴">
        {tabItems.map(({ id, label, icon: Icon }) => (
          <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => goTab(id)}>
            <Icon size={21} strokeWidth={activeTab === id ? 2.6 : 2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {selectedItem && <DetailSheet item={selectedItem} close={() => setSelectedItem(null)} openMap={openMap} bought={bought} toggleBought={toggleBought} />}
      {selectedReservation && <ReservationSheet reservation={selectedReservation} close={() => setSelectedReservation(null)} showSchedule={(day) => { setSelectedReservation(null); setSelectedDay(day); goTab('schedule') }} />}
      {showShoppingList && <ShoppingSheet close={() => setShowShoppingList(false)} bought={bought} toggleBought={toggleBought} />}
    </div>
  )
}

type HomeProps = {
  countdown: number; weather: WeatherData | null; checklistDone: number; checklistTotal: number; reservationDone: number; reservationTotal: number; nextTodo?: string
  checked: Record<string, boolean>; toggleCheck: (id: string) => void; goTab: (tab: Tab) => void; setSelectedDay: (day: number) => void
  isInstalled: boolean; showInstallHelp: boolean; installApp: () => Promise<void>
}

function HomeView({ countdown, weather, checklistDone, checklistTotal, reservationDone, reservationTotal, nextTodo, checked, toggleCheck, goTab, setSelectedDay, isInstalled, showInstallHelp, installApp }: HomeProps) {
  const todayWeather = weather?.current
  const tripStarted = countdown <= 0
  const quickItems = checklistGroups.slice(1).flatMap((group) => group.items).filter((item) => !checked[item.id]).slice(0, 3)
  return <div className="view home-view">
    <section className="hero">
      <img src={`${import.meta.env.BASE_URL}nha-trang-hero.png`} alt="노을이 비치는 나트랑 바다" />
      <div className="hero-shade" />
      <div className="hero-top"><span>우리 가족 여행</span><span className="live-dot">LIVE PLAN</span></div>
      <div className="hero-content">
        <p className="eyebrow">VIETNAM · NHA TRANG</p>
        <h1>우리 가족의<br />첫 해외여행<br />탐방기</h1>
        <div className="hero-meta">
          <div><CalendarDays size={17} /><span>2026. 8. 19 — 23</span></div>
          <div><MapPin size={17} /><span>나트랑 · 판랑</span></div>
        </div>
      </div>
      <div className="countdown"><strong>{tripStarted ? '여행 중' : `D-${countdown}`}</strong><span>{tripStarted ? '함께 즐겨요!' : '설레는 여행까지'}</span></div>
    </section>

    <div className="content-stack overlap">
      <section className="status-row">
        <button className="mini-status weather-status" onClick={() => goTab('tools')}>
          <span className="status-icon weather-mark"><WeatherMiniIcon code={todayWeather?.weather_code} /></span>
          <span><small>나트랑 현재 날씨</small>{todayWeather ? <strong><b>{Math.round(todayWeather.temperature_2m)}°</b><em>{weatherLabel(todayWeather.weather_code)}</em></strong> : <strong>날씨 확인 중</strong>}</span>
          <ChevronRight size={17} />
        </button>
        <button className="mini-status" onClick={() => goTab('checklist')}>
          <span className="status-icon check"><Check size={20} /></span>
          <span><small>준비 완료</small><strong>{checklistDone} / {checklistTotal}</strong></span>
          <ChevronRight size={17} />
        </button>
      </section>

      <section>
        <div className="section-heading"><div><p className="eyebrow coral">OUR JOURNEY</p><h2>여행 한눈에 보기</h2></div><button onClick={() => goTab('schedule')}>전체 일정 <ChevronRight size={16} /></button></div>
        <div className="day-strip">
          {tripDays.map((day, index) => <button key={day.date} className="day-preview" onClick={() => { setSelectedDay(index); goTab('schedule') }}>
            <div className="day-number"><small>DAY</small><strong>{index + 1}</strong></div>
            <div className="day-copy"><span>{day.dateLabel} ({day.weekday})</span><strong>{day.theme}</strong><small>{day.summary}</small></div>
            <ChevronRight size={18} />
          </button>)}
        </div>
      </section>

      <section className="booking-card">
        <div className="booking-top"><span className="round-icon"><TicketCheck size={20} /></span><div><small>예약 현황</small><strong>{reservationDone} / {reservationTotal} 완료</strong></div><div className="progress-ring" style={{ '--value': `${reservationDone / reservationTotal * 100}%` } as React.CSSProperties}><span>{Math.round(reservationDone / reservationTotal * 100)}%</span></div></div>
        {nextTodo ? <button className="next-task" onClick={() => goTab('checklist')}><span><CircleAlert size={17} /> 다음으로 챙길 것</span><strong>{nextTodo}</strong><ChevronRight size={17} /></button> : <button className="all-done" onClick={() => goTab('bookings')}><TicketCheck size={18} /><span>예약 {reservationTotal}건의 상세 내역 보기</span><ChevronRight size={17} /></button>}
      </section>

      <section>
        <div className="section-heading"><div><p className="eyebrow coral">DON'T FORGET</p><h2>먼저 챙겨요</h2></div><button onClick={() => goTab('checklist')}>전체 보기 <ChevronRight size={16} /></button></div>
        <div className="quick-checks">
          {quickItems.map((item) => <button key={item.id} onClick={() => toggleCheck(item.id)} className={checked[item.id] ? 'done' : ''}><span className="checkbox">{checked[item.id] && <Check size={15} />}</span><span>{item.label}</span></button>)}
        </div>
      </section>

      {!isInstalled && <section className="install-card">
        <span className="install-icon"><Download size={21} /></span>
        <div><small>휴대폰에서 더 편하게</small><strong>여행 앱으로 설치하기</strong><p>홈 화면에서 바로 열고, 한 번 본 일정은 인터넷이 불안정해도 확인할 수 있어요.</p></div>
        <button onClick={() => void installApp()}>설치</button>
        {showInstallHelp && <p className="install-help"><b>아이폰:</b> Safari 공유 버튼 → ‘홈 화면에 추가’<br /><b>안드로이드:</b> Chrome 메뉴 → ‘앱 설치’ 또는 ‘홈 화면에 추가’</p>}
      </section>}

      <p className="footer-note">우리 가족의 즐거운 나트랑 여행을 위해 🌴</p>
    </div>
  </div>
}

function ScheduleView({ selectedDay, setSelectedDay, setSelectedItem, setSelectedReservation, openMap, openShopping }: { selectedDay: number; setSelectedDay: (value: number) => void; setSelectedItem: (item: PlanItem) => void; setSelectedReservation: (reservation: Reservation) => void; openMap: (query: string) => void; openShopping: () => void }) {
  const day = tripDays[selectedDay]
  return <div className="view page-view">
    <header className="page-header dark-header"><p className="eyebrow">OUR JOURNEY</p><h1>전체 일정</h1><p>{totalScheduleItems}개의 순간, 하나의 가족 여행</p></header>
    <div className="sticky-days">
      {tripDays.map((item, index) => <button key={item.date} className={selectedDay === index ? 'active' : ''} onClick={() => setSelectedDay(index)}><small>{item.weekday}요일</small><strong>{item.dateLabel}</strong><span>{item.theme}</span></button>)}
    </div>
    <div className="schedule-content">
      <div className="day-title"><div><span>DAY {selectedDay + 1}</span><h2>{day.theme}</h2><p>{day.summary}</p></div><div className="date-badge"><strong>{day.dateLabel.split('.')[1]}</strong><small>AUG</small></div></div>
      <div className="timeline">
        {day.items.map((item, index) => {
          const booking = item.reservationId ? reservations.find((reservation) => reservation.id === item.reservationId) : undefined
          return <article key={item.id} className={`timeline-item ${item.highlight ? 'highlight' : ''}`}>
            <div className="timeline-rail"><span className="time">{item.time}</span><i>{index + 1}</i></div>
            <div className="timeline-card" role="button" tabIndex={0} onClick={() => setSelectedItem(item)} onKeyDown={(event) => { if (event.key === 'Enter') setSelectedItem(item) }}>
              <div className="timeline-card-top"><div><h3>{item.title}</h3>{item.subtitle && <p>{item.subtitle}</p>}</div>{item.action && <span className={`action-chip action-${item.action}`}>{item.action}</span>}</div>
              {(item.duration || item.transport || item.serviceLabel) && <div className="item-meta">{item.duration && <span className="duration-meta"><Clock3 size={14} />{item.duration}</span>}{item.transport && <span className={`transport-meta tone-${transportTone(item.transport)}`}><Navigation size={14} />{item.transport}</span>}{item.serviceLabel && <span className="service-meta"><Luggage size={14} />{item.serviceLabel}</span>}</div>}
              {item.highlight && <div className="change-note"><Info size={15} /> 변경된 최신 일정</div>}
              {item.memo && <div className="flex-note"><StickyNote size={15} /><div><strong>일정 변경 가능</strong><p>{item.memo}</p></div></div>}
              <div className="card-actions"><span>자세히 보기 <ChevronRight size={15} /></span><div>{booking && <button className="booking-action" onClick={(event) => { event.stopPropagation(); setSelectedReservation(booking) }}><TicketCheck size={14} /> {booking.channel}</button>}{item.shoppingList && <button className="shopping-action" onClick={(event) => { event.stopPropagation(); openShopping() }}><ShoppingBasket size={14} /> 장보기</button>}{item.mapQuery && <button onClick={(event) => { event.stopPropagation(); openMap(item.mapQuery!) }}><MapPin size={15} /> 지도</button>}</div></div>
            </div>
          </article>
        })}
      </div>
    </div>
  </div>
}

function ChannelIcon({ channel, size = 16 }: { channel: Reservation['channel']; size?: number }) {
  if (channel === '티웨이항공') return <Plane size={size} />
  if (channel === '카카오톡') return <MessageCircle size={size} />
  if (channel === '이메일') return <Mail size={size} />
  if (channel === 'Google · TableCheck') return <MapPin size={size} />
  return <TicketCheck size={size} />
}

function BookingsView({ setSelectedReservation, showSchedule }: { setSelectedReservation: (reservation: Reservation) => void; showSchedule: (day: number) => void }) {
  return <div className="view page-view bookings-view">
    <header className="page-header dark-header"><p className="eyebrow">BOOKING FILE</p><h1>상세 예약 내역</h1><p>예약 채널과 시간, 차량 조건까지 한곳에 모았어요.</p></header>
    <section className="booking-summary">
      <div><span><TicketCheck size={22} /></span><div><small>확정된 예약</small><strong>{reservations.length}건</strong></div></div>
      <div className="booking-summary-state"><Check size={15} /> 모두 일정에 연결됨</div>
    </section>
    <div className="booking-days">
      {tripDays.map((day, dayIndex) => {
        const dayBookings = reservations.filter((reservation) => reservation.date === day.date)
        if (!dayBookings.length) return null
        return <section key={day.date} className="booking-day">
          <div className="booking-date-heading"><div><span>DAY {dayIndex + 1}</span><strong>{day.dateLabel} ({day.weekday})</strong></div><button onClick={() => showSchedule(dayIndex)}>일정 보기 <ChevronRight size={15} /></button></div>
          <div className="booking-list">
            {dayBookings.map((reservation) => <button key={reservation.id} className="reservation-card" onClick={() => setSelectedReservation(reservation)}>
              <span className="reservation-channel-icon"><ChannelIcon channel={reservation.channel} size={18} /></span>
              <span className="reservation-card-copy"><span className="reservation-card-top"><em>{reservation.channel}</em><i><Check size={11} /> 확정</i></span><strong>{reservation.title}</strong><small><Clock3 size={12} /> {reservation.time}</small><small><MapPin size={12} /> {reservation.location}</small></span>
              <ChevronRight size={18} />
            </button>)}
          </div>
        </section>
      })}
    </div>
  </div>
}

function ChecklistView({ checked, setChecked, total, done }: { checked: Record<string, boolean>; setChecked: React.Dispatch<React.SetStateAction<Record<string, boolean>>>; total: number; done: number }) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => Object.fromEntries(checklistGroups.map((group) => [group.title, true])))
  const percent = Math.round(done / total * 100)
  return <div className="view page-view checklist-view">
    <header className="page-header sand-header"><p className="eyebrow coral">PACK WITH CARE</p><h1>여행 준비물</h1><p>체크한 항목은 이 기기에 자동으로 저장돼요.</p></header>
    <section className="check-progress-card">
      <div className="check-progress-copy"><span><Luggage size={20} /></span><div><small>전체 준비 현황</small><strong>{done}<em> / {total} 완료</em></strong></div></div>
      <div className="bar"><i style={{ width: `${percent}%` }} /></div><p>{percent === 100 ? '완벽해요. 이제 떠날 일만 남았어요! 🎉' : `${100 - percent}%만 더 챙기면 준비 끝!`}</p>
    </section>
    <div className="checklist-groups">
      {checklistGroups.map((group) => {
        const groupDone = group.items.filter((item) => checked[item.id]).length
        const isOpen = openGroups[group.title]
        return <section className="check-group" key={group.title}>
          <button className="group-heading" onClick={() => setOpenGroups((prev) => ({ ...prev, [group.title]: !prev[group.title] }))}><span className="group-emoji">{group.emoji}</span><span><strong>{group.title}</strong><small>{groupDone} / {group.items.length} 완료</small></span><ChevronDown size={20} className={isOpen ? 'rotate' : ''} /></button>
          {isOpen && <div className="group-items">{group.items.map((item) => <button key={item.id} className={`check-item ${checked[item.id] ? 'done' : ''}`} onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}><span className="checkbox">{checked[item.id] && <Check size={16} />}</span><span className="check-copy"><strong>{item.label}</strong>{item.note && <small>{item.note}</small>}</span>{item.confirmed && checked[item.id] ? <em className="confirmed-label">예약 완료</em> : item.priority && !checked[item.id] ? <em>중요</em> : null}</button>)}</div>}
        </section>
      })}
    </div>
    {done > 0 && <button className="reset-button" onClick={() => setChecked({ ...confirmedChecklistState })}>개인 준비물 체크 초기화</button>}
  </div>
}

type PriceCategory = '전체' | '먹거리' | '기념품' | '의류' | '식품'
type MarketPrice = { name: string; note: string; category: Exclude<PriceCategory, '전체'>; min: number; max: number }

const marketPrices: MarketPrice[] = [
  { name: '길거리 간식·꼬치', note: '종류와 크기에 따라 달라요', category: '먹거리', min: 15000, max: 50000 },
  { name: '자석·열쇠고리', note: '여러 개 사면 묶음 가격 제안', category: '기념품', min: 15000, max: 30000 },
  { name: '에코백', note: '재질과 자수 상태 확인', category: '기념품', min: 40000, max: 90000 },
  { name: '모자·슬리퍼', note: '마감과 착용감 먼저 확인', category: '의류', min: 50000, max: 100000 },
  { name: '나트랑 티셔츠', note: '원단과 인쇄 품질에 따라 차이', category: '의류', min: 80000, max: 150000 },
  { name: '스카프·작은 액세서리', note: '소재에 따라 가격 차이가 커요', category: '기념품', min: 50000, max: 150000 },
  { name: '로컬 커피 500g', note: '원두·분쇄 여부와 제조일 확인', category: '식품', min: 70000, max: 120000 },
  { name: '캐슈넛 500g', note: '실제 중량과 밀봉 상태 확인', category: '식품', min: 80000, max: 150000 },
]

function PriceGuideView({ rate }: { rate: RateData | null }) {
  const [category, setCategory] = useState<PriceCategory>('전체')
  const [selected, setSelected] = useState<MarketPrice>(marketPrices[1])
  const [quotedPrice, setQuotedPrice] = useState(0)
  const savedRate = Number(localStorage.getItem('nha-trang-custom-rate') || 0)
  const ratePerTenThousand = savedRate || (rate ? rate.rate * 10000 : 548)
  const toKrw = (vnd: number) => Math.round(vnd / 10000 * ratePerTenThousand)
  const filtered = category === '전체' ? marketPrices : marketPrices.filter((item) => item.category === category)
  const verdict = !quotedPrice ? null : quotedPrice <= selected.max
    ? { tone: 'good', title: '적정 범위예요', text: '품질을 확인하고 마음에 들면 구매해도 괜찮아요.' }
    : quotedPrice <= selected.max * 1.3
      ? { tone: 'warn', title: '조금 비싼 편이에요', text: `${formatNumber(selected.max)}동 안쪽으로 웃으며 흥정해 보세요.` }
      : { tone: 'high', title: '많이 비싼 편이에요', text: '바로 사지 말고 다른 가게 가격도 비교해 보세요.' }

  return <div className="view page-view prices-view">
    <header className="page-header price-header"><p className="eyebrow">SMART SHOPPING</p><h1>바가지 방지 시세표</h1><p>상인이 부른 가격을 넣고 적정한지 바로 확인해요.</p></header>
    <div className="price-content">
      <section className="price-rate-strip"><span><Banknote size={18} /></span><div><small>한화 환산 기준</small><strong>1만 동 = {formatNumber(ratePerTenThousand)}원</strong></div><em>{savedRate ? '내가 설정한 환율' : rate ? `${rate.date} 시장 환율` : '기본 참고 환율'}</em></section>

      <section className="quote-checker">
        <div className="price-section-title"><span><ShoppingBasket size={20} /></span><div><small>상인이 얼마를 불렀나요?</small><h2>가격 바로 확인</h2></div></div>
        <label className="quote-item-select"><span>비교 물품</span><select value={selected.name} onChange={(event) => { const item = marketPrices.find((price) => price.name === event.target.value); if (item) setSelected(item) }}>{marketPrices.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
        <label className="quote-input"><span>부른 가격</span><div><input inputMode="numeric" value={quotedPrice ? formatNumber(quotedPrice) : ''} placeholder="예: 100,000" onChange={(event) => setQuotedPrice(Number(event.target.value.replace(/\D/g, '')))} /><b>동</b></div><small>{quotedPrice ? `${formatVndReading(quotedPrice)} · 한화 약 ${formatNumber(toKrw(quotedPrice))}원` : '숫자만 입력하면 돼요'}</small></label>
        {verdict && <div className={`quote-verdict ${verdict.tone}`}><span>{verdict.tone === 'good' ? <Check size={19} /> : <CircleAlert size={19} />}</span><p><strong>{verdict.title}</strong><small>{verdict.text}</small></p></div>}
      </section>

      <section className="market-list-section">
        <div className="price-section-heading"><div><small>담시장·야시장 참고</small><h2>물품별 예상 가격</h2></div><span>흥정 후 기준</span></div>
        <div className="price-filters">{(['전체', '먹거리', '기념품', '의류', '식품'] as PriceCategory[]).map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="market-price-list">{filtered.map((item) => <button key={item.name} onClick={() => { setSelected(item); setQuotedPrice(0); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <div><span>{item.category}</span><strong>{item.name}</strong><small>{item.note}</small></div>
          <p><strong>{formatNumber(item.min)}~{formatNumber(item.max)}동</strong><em>{formatVndReading(item.min)}~{formatVndReading(item.max)}</em><small>약 {formatNumber(toKrw(item.min))}~{formatNumber(toKrw(item.max))}원</small></p>
        </button>)}</div>
      </section>

      <section className="bargain-guide"><div className="price-section-title"><span><Tags size={20} /></span><div><small>부담 없이 웃으면서</small><h2>시장 흥정 요령</h2></div></div>
        <div><b>1</b><p><strong>첫 가격에 바로 사지 않기</strong><small>관광객에게는 적정가보다 50~100% 높게 부르기도 해요.</small></p></div>
        <div><b>2</b><p><strong>2~3곳 먼저 비교하기</strong><small>같은 물건도 가게마다 차이가 커요. 여러 개면 10~20% 할인을 제안해요.</small></p></div>
        <div><b>3</b><p><strong>정찰제 매장은 흥정하지 않기</strong><small>롯데마트·편의점·가격표가 있는 기념품점은 표시 가격으로 계산해요.</small></p></div>
        <div><b>4</b><p><strong>가격과 물건을 다시 확인하기</strong><small>합의한 총액, 0의 개수, 수량과 상태를 확인한 뒤 결제해요.</small></p></div>
      </section>

      <p className="market-source-note">2026년 8월 참고용 · 품질·수량·가게에 따라 달라질 수 있어요. <a href="https://vietnamspot.ru/en/blog/nha-trang-markets" target="_blank" rel="noreferrer">현지 시장 가격 출처 <ExternalLink size={12} /></a></p>
    </div>
  </div>
}

function ToolsView({ weather, weatherError, refreshWeather, rate, rateError, refreshRate, amount, setAmount, showPrivateBudget }: { weather: WeatherData | null; weatherError: boolean; refreshWeather: () => Promise<void>; rate: RateData | null; rateError: boolean; refreshRate: () => Promise<void>; amount: number; setAmount: (value: number) => void; showPrivateBudget: boolean }) {
  const [manualRate, setManualRate] = useState(() => localStorage.getItem('nha-trang-custom-rate') || '')
  const [direction, setDirection] = useState<'vnd' | 'krw'>(() => new URLSearchParams(window.location.search).get('currency') === 'krw' ? 'krw' : 'vnd')
  const [krwAmount, setKrwAmount] = useState(10000)
  const [exchangedAmount, setExchangedAmount] = useState(() => Number(localStorage.getItem('nha-trang-exchanged-vnd') || 0))
  const targetBudget = 30000000
  const marketRatePerTenThousand = rate ? rate.rate * 10000 : null
  const appliedRatePerTenThousand = manualRate ? Number(manualRate) : marketRatePerTenThousand
  const convertedKrw = appliedRatePerTenThousand ? amount / 10000 * appliedRatePerTenThousand : 0
  const convertedVnd = appliedRatePerTenThousand ? krwAmount / appliedRatePerTenThousand * 10000 : 0
  const vndPerKrw = appliedRatePerTenThousand ? 10000 / appliedRatePerTenThousand : 0
  const isCustomRate = manualRate !== ''
  const remainingBudget = Math.max(targetBudget - exchangedAmount, 0)
  const budgetProgress = Math.min(exchangedAmount / targetBudget * 100, 100)
  const budgetToKrw = (vnd: number) => appliedRatePerTenThousand ? vnd / 10000 * appliedRatePerTenThousand : 0
  const budgetRows = [
    { label: '현장 고정비', note: '머드스파 · 코이팜 · 궁스파 차량', min: 6520000 },
    { label: 'TOM79 해산물', note: '랍스터 포함 5명 예상', min: 5500000 },
    { label: '궁스파 마사지', note: '정확한 잔금 확인 전 여유분', min: 3000000 },
    { label: '식사 · 카페', note: '피자포피스 · 배달 · 만 · 퍼틴 등', min: 6000000, max: 8000000 },
    { label: 'Grab · 입장료 · 팁', note: '현금 사용 가능성 높은 항목', min: 4000000, max: 5000000 },
    { label: '쇼핑 · 비상금', note: '담시장 · 롯데마트 · 예비비', min: 3000000, max: 5000000 },
  ]

  useEffect(() => {
    if (manualRate) localStorage.setItem('nha-trang-custom-rate', manualRate)
    else localStorage.removeItem('nha-trang-custom-rate')
  }, [manualRate])

  useEffect(() => {
    localStorage.setItem('nha-trang-exchanged-vnd', String(exchangedAmount))
  }, [exchangedAmount])

  return <div className="view page-view tools-view">
    <header className="page-header dark-header"><p className="eyebrow">LOCAL COMPANION</p><h1>현지 도구</h1><p>{showPrivateBudget ? '날씨·환율·여행 경비까지 한곳에서 확인해요.' : '날씨와 환율을 여행 중 바로 확인해요.'}</p></header>
    <div className="tools-content">
      <section className="weather-card">
        <div className="tool-heading"><div><span className="tool-icon"><Cloud size={21} /></span><div><small>실시간 날씨</small><h2>나트랑</h2></div></div><button aria-label="날씨 새로고침" onClick={() => void refreshWeather()}><RefreshCw size={18} /></button></div>
        {weather ? <><div className="current-weather"><div><strong>{Math.round(weather.current.temperature_2m)}°</strong><span>{weatherLabel(weather.current.weather_code)}</span><small>체감 {Math.round(weather.current.apparent_temperature)}°</small></div><div className="condition-word">NOW<br /><small>NHA TRANG</small></div></div>
          <div className="weather-stats"><span><Umbrella size={17} /><small>습도</small><strong>{weather.current.relative_humidity_2m}%</strong></span><span><Wind size={17} /><small>바람</small><strong>{Math.round(weather.current.wind_speed_10m)} km/h</strong></span><span><CloudRain size={17} /><small>오늘 비</small><strong>{weather.daily.precipitation_probability_max[0]}%</strong></span></div>
          <div className="forecast-strip">{weather.daily.time.slice(0, 5).map((date, index) => <div key={date}><small>{index === 0 ? '오늘' : new Date(`${date}T00:00:00`).toLocaleDateString('ko-KR', { weekday: 'short' })}</small>{weather.daily.precipitation_probability_max[index] >= 40 ? <CloudRain size={18} /> : <Cloud size={18} />}<strong>{Math.round(weather.daily.temperature_2m_max[index])}°</strong><span>{weather.daily.precipitation_probability_max[index]}%</span></div>)}</div>
          <p className="source-note">Open-Meteo 제공 · 예보는 수시로 바뀔 수 있어요</p></> : <div className="tool-loading">{weatherError ? <><CircleAlert size={22} /><span>날씨를 불러오지 못했어요.</span><button onClick={() => void refreshWeather()}>다시 시도</button></> : <><RefreshCw size={22} className="spin" /><span>나트랑 날씨 확인 중…</span></>}</div>}
      </section>

      <section className="converter-card">
        <div className="tool-heading"><div><span className="tool-icon coral-bg"><ArrowDownUp size={20} /></span><div><small>오늘의 환율</small><h2>동 ↔ 원 계산기</h2></div></div><button aria-label="환율 새로고침" onClick={() => void refreshRate()}><RefreshCw size={18} /></button></div>
        {rate ? <><div className="rate-editor"><div><strong>적용 환율</strong><small>{isCustomRate ? '직접 설정한 환율' : `${rate.date} 시장 환율`}</small></div><label><span>1만 동 =</span><input inputMode="decimal" value={isCustomRate ? manualRate : marketRatePerTenThousand?.toFixed(1) ?? ''} onChange={(event) => setManualRate(event.target.value.replace(/[^0-9.]/g, ''))} aria-label="1만 동당 적용 원화" /><span>원</span></label><p className="rate-reverse">1원 = <strong>{new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 }).format(vndPerKrw)}동</strong></p>{isCustomRate && <button onClick={() => setManualRate('')}>시장 환율로</button>}</div>
          {direction === 'vnd' ? <label className="money-input"><span><i>₫</i><small>베트남 동 VND</small></span><input inputMode="numeric" value={amount ? formatNumber(amount) : ''} onChange={(event) => setAmount(Number(event.target.value.replace(/\D/g, '')))} aria-label="베트남 동 금액" /><em className="money-reading">{formatVndReading(amount)}</em></label> : <label className="money-input"><span><i>₩</i><small>한국 원 KRW</small></span><input inputMode="numeric" value={krwAmount ? formatNumber(krwAmount) : ''} onChange={(event) => setKrwAmount(Number(event.target.value.replace(/\D/g, '')))} aria-label="한국 원 금액" /><em className="money-reading">{formatKrwReading(krwAmount)}</em></label>}
          <div className="swap-line"><span /><button onClick={() => setDirection((current) => current === 'vnd' ? 'krw' : 'vnd')} aria-label="환율 계산 방향 바꾸기"><ArrowDownUp size={17} /></button><span /></div>
          {direction === 'vnd' ? <div className="money-result"><span><i>₩</i><small>한국 원 KRW</small></span><strong>{formatNumber(convertedKrw)}원</strong></div> : <div className="money-result"><span><i>₫</i><small>베트남 동 VND</small></span><div className="money-result-value"><strong>{formatNumber(convertedVnd)}동</strong><em>{formatVndReading(convertedVnd)}</em></div></div>}
          <div className="quick-amounts">{direction === 'vnd' ? [100000, 500000, 1000000, 2000000].map((value) => <button key={value} className={amount === value ? 'active' : ''} onClick={() => setAmount(value)}><strong>{formatNumber(value)}동</strong><small>{formatVndReading(value)}</small></button>) : [10000, 50000, 100000, 500000].map((value) => <button key={value} className={krwAmount === value ? 'active' : ''} onClick={() => setKrwAmount(value)}><strong>{formatNumber(value)}원</strong><small>{formatKrwReading(value)}</small></button>)}</div>
          <p className="source-note">API 환율: 1만 동 = {formatNumber(marketRatePerTenThousand ?? 0)}원 · 실제 환전·카드 결제 환율과 다를 수 있어요</p></> : <div className="tool-loading">{rateError ? <><CircleAlert size={22} /><span>환율을 불러오지 못했어요.</span><button onClick={() => void refreshRate()}>다시 시도</button></> : <><RefreshCw size={22} className="spin" /><span>환율 확인 중…</span></>}</div>}
      </section>

      {showPrivateBudget && <section className="budget-planner-card">
        <div className="tool-heading"><div><span className="tool-icon budget-bg"><PiggyBank size={21} /></span><div><small>가족 5명 여행 예산</small><h2>트래블월렛 환전 계획</h2></div></div><span className="budget-goal-badge">목표 3천만 동</span></div>

        <div className="budget-target">
          <div><small>추천 충전 목표</small><strong>30,000,000동</strong><em>3,000만 동</em></div>
          <span>{appliedRatePerTenThousand ? `한화 약 ${formatNumber(budgetToKrw(targetBudget))}원` : '환율 확인 중'}</span>
        </div>

        <div className="budget-progress"><span style={{ width: `${budgetProgress}%` }} /></div>
        <div className="budget-progress-copy"><span>현재 {formatNumber(exchangedAmount)}동 충전</span><strong>{Math.round(budgetProgress)}%</strong></div>

        <label className="exchange-saved-input"><span><strong>지금까지 환전한 금액</strong><small>입력한 금액은 이 휴대폰에 저장돼요.</small></span><div><input inputMode="numeric" value={exchangedAmount ? formatNumber(exchangedAmount) : ''} placeholder="0" onChange={(event) => setExchangedAmount(Number(event.target.value.replace(/\D/g, '')))} aria-label="지금까지 환전한 베트남 동" /><b>동</b></div><em>{appliedRatePerTenThousand ? `한화 약 ${formatNumber(budgetToKrw(exchangedAmount))}원` : '환율 확인 중'}</em></label>
        <div className="exchange-quick-buttons">{[5000000, 10000000, 20000000, 25000000, 30000000].map((value) => <button key={value} className={exchangedAmount === value ? 'active' : ''} onClick={() => setExchangedAmount(value)}>{formatVndReading(value)}</button>)}</div>

        <div className="budget-remaining"><span>목표까지 남은 금액</span><strong>{formatNumber(remainingBudget)}동</strong><small>{appliedRatePerTenThousand ? `한화 약 ${formatNumber(budgetToKrw(remainingBudget))}원` : '환율 확인 중'}</small></div>

        <div className="budget-breakdown"><h3>예상 사용처 · 한화 비교</h3>{budgetRows.map((item) => <div key={item.label}><span><strong>{item.label}</strong><small>{item.note}</small></span><p><b>{formatVndReading(item.min)}{item.max ? `~${formatVndReading(item.max)}` : ''}</b><em>{appliedRatePerTenThousand ? `약 ${formatNumber(budgetToKrw(item.min))}${item.max ? `~${formatNumber(budgetToKrw(item.max))}` : ''}원` : '환율 확인 중'}</em></p></div>)}</div>

        <div className="budget-advice"><Info size={18} /><p><strong>조금씩 나눠 충전하면 돼요.</strong><span>여행 전 환율을 보며 2,500만 동까지 나눠 충전하고, 필요하면 500만 동을 추가해 총 3,000만 동을 맞춰요. 전액을 현금으로 들고 가는 뜻은 아니에요.</span></p></div>
        <div className="cash-plan"><Banknote size={19} /><p><strong>현지 첫 현금은 700만~800만 동</strong><span>{appliedRatePerTenThousand ? `한화 약 ${formatNumber(budgetToKrw(7000000))}~${formatNumber(budgetToKrw(8000000))}원` : '환율 확인 중'} · VPBank ATM에서 수수료를 확인하고 인출해요.</span></p></div>
        <p className="prepaid-note">머드스파 300만 동과 코이팜 305만 동이 이미 결제됐다면 목표에서 <strong>605만 동</strong>을 빼도 돼요.</p>
      </section>}

      <section className="payment-guide-card">
        <div className="tool-heading"><div><span className="tool-icon wallet-bg"><WalletCards size={20} /></span><div><small>우리 가족 결제 수단</small><h2>트래블월렛 카드 1장</h2></div></div><span className="checked-date">8월 1일 확인</span></div>
        <div className="atm-highlight">
          <span className="bank-mark"><Landmark size={21} /></span>
          <div><span className="status-pill">ATM 1순위</span><h3>VPBank를 먼저 찾아요</h3><p>트래블월렛 해외카드의 현지 ATM 이용료가 무료였다는 사례가 많아요.</p></div>
        </div>
        <div className="fee-warning"><CircleAlert size={18} /><p><strong>무료가 공식 보장된 것은 아니에요.</strong><span>은행 정책은 바뀔 수 있으니 출금 직전 화면의 수수료가 <b>0 VND</b>인지 확인하고, 금액이 나오면 취소해요.</span></p></div>
        <a className="atm-map-link" href="https://www.google.com/maps/search/?api=1&query=VPBank+ATM+Nha+Trang" target="_blank" rel="noreferrer"><MapPin size={17} /><span>나트랑 VPBank ATM 찾기</span><ChevronRight size={17} /></a>

        <div className="payment-steps">
          <h3>ATM에서 이렇게 출금해요</h3>
          <div><span>1</span><p><strong>출국 전 앱 점검</strong><small>카드 활성화·VND 잔액·ATM 이용 한도를 트래블월렛 앱에서 확인해요.</small></p></div>
          <div><span>2</span><p><strong>출금 통화는 VND</strong><small>KRW 환전 제안은 거절하고 베트남 현지 통화로 진행해요.</small></p></div>
          <div><span>3</span><p><strong>수수료 화면 확인</strong><small>0 VND일 때만 승인하고, 현금과 카드를 모두 받은 뒤 자리를 떠나요.</small></p></div>
        </div>

        <div className="card-safety-grid">
          <div><CreditCard size={18} /><strong>결제는 VND</strong><small>원화 결제·KRW·Conversion은 선택하지 않기</small></div>
          <div><Banknote size={18} /><strong>비상 현금 분리</strong><small>카드 한 장만 가져가므로 소액 현금은 따로 보관</small></div>
          <div><ReceiptText size={18} /><strong>금액 재확인</strong><small>0의 개수와 영수증 통화를 결제 전에 확인</small></div>
          <div><ShieldCheck size={18} /><strong>분실 즉시 잠금</strong><small>카드는 눈앞에서 결제하고 분실 시 앱에서 정지</small></div>
        </div>
        <p className="payment-source">VPBank 해외 발행 카드 수수료는 ATM 화면이 최종 기준입니다. <a href="https://www.visa.com/en-us/personal/travel/dynamic-currency-conversion" target="_blank" rel="noreferrer">Visa 원화결제 안내</a></p>
      </section>

      <section className="tips-card"><div className="tool-heading"><div><span className="tool-icon yellow-bg"><Sparkles size={20} /></span><div><small>알아두면 좋아요</small><h2>현지 메모</h2></div></div></div>
        <div className="tip-list"><div><span>🚕</span><p><strong>이동은 Grab</strong><small>탑승 전 차량 번호를 꼭 확인해요.</small></p></div><div><span>💵</span><p><strong>작은 가게와 시장은 현금</strong><small>호텔·쇼핑몰·큰 식당은 카드가 편하지만 노점과 시장은 현금을 준비해요.</small></p></div><div><span>🤝</span><p><strong>시장은 부드럽게 흥정</strong><small>먼저 여러 가게 가격을 살펴보고 웃으며 적당히 제안해요.</small></p></div><div><span>🧾</span><p><strong>팁은 의무가 아니에요</strong><small>식당·카페는 보통 필요 없고, 만족한 스파나 개인 가이드에게는 자율적으로 줘요.</small></p></div><div><span>🛕</span><p><strong>사원 복장 주의</strong><small>어깨와 무릎을 가릴 얇은 옷을 챙겨요.</small></p></div></div>
        <p className="culture-source"><a href="https://vietnam.travel/node/1262" target="_blank" rel="noreferrer">베트남 관광청 결제·팁 문화 안내 보기 <ExternalLink size={13} /></a></p>
      </section>
      <a className="emergency-link" href="tel:+82232100404"><span><strong>영사안전콜센터 · 24시간</strong><small>사건·사고 긴급상담 +82-2-3210-0404</small></span><ExternalLink size={18} /></a>
    </div>
  </div>
}

function DetailSheet({ item, close, openMap, bought, toggleBought }: { item: PlanItem; close: () => void; openMap: (query: string) => void; bought: Record<string, boolean>; toggleBought: (id: string) => void }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => event.key === 'Escape' && close()
    window.addEventListener('keydown', handler)
    document.body.classList.add('modal-open')
    return () => { window.removeEventListener('keydown', handler); document.body.classList.remove('modal-open') }
  }, [close])
  return <div className="sheet-layer" role="dialog" aria-modal="true" aria-label={`${item.title} 상세 정보`} onClick={close}>
    <section className="detail-sheet" onClick={(event) => event.stopPropagation()}>
      <button className="sheet-handle" onClick={close} aria-label="닫기"><span /></button>
      <div className="sheet-time"><span>{item.time}</span>{item.action && <em>{item.action}</em>}</div>
      <h2>{item.title}</h2>{item.subtitle && <p className="sheet-subtitle">{item.subtitle}</p>}
      {(item.duration || item.transport || item.serviceLabel) && <div className="sheet-meta">{item.duration && <span className="duration-meta"><Clock3 size={17} />{item.duration}</span>}{item.transport && <span className={`transport-meta tone-${transportTone(item.transport)}`}><Navigation size={17} />{item.transport}</span>}{item.serviceLabel && <span className="service-meta"><Luggage size={17} />{item.serviceLabel}</span>}</div>}
      {item.memo && <div className="flex-note sheet-flex-note"><StickyNote size={17} /><div><strong>일정 변경 가능</strong><p>{item.memo}</p></div></div>}
      {item.description && <p className="sheet-description">{item.description}</p>}
      {item.tips && <div className="tip-box"><strong><Info size={17} /> 꼭 확인해요</strong>{item.tips.map((tip) => <p key={tip}>{tip}</p>)}</div>}
      {item.shoppingList && <section className="shopping-inline"><div className="shopping-inline-head"><ShoppingBasket size={16} /> 장보면 좋은 리스트</div><ShoppingListContent bought={bought} toggleBought={toggleBought} showCartNote /></section>}
      {item.mapQuery && <button className="map-button" onClick={() => openMap(item.mapQuery!)}><MapPin size={18} /> Google 지도에서 보기 <ExternalLink size={16} /></button>}
    </section>
  </div>
}

function ShoppingSheet({ close, bought, toggleBought }: { close: () => void; bought: Record<string, boolean>; toggleBought: (id: string) => void }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => event.key === 'Escape' && close()
    window.addEventListener('keydown', handler)
    document.body.classList.add('modal-open')
    return () => { window.removeEventListener('keydown', handler); document.body.classList.remove('modal-open') }
  }, [close])
  const done = lotteMartList.filter((item) => bought[item.id]).length
  return <div className="sheet-layer shopping-layer" role="dialog" aria-modal="true" aria-label="롯데마트 장보기 리스트" onClick={close}>
    <section className="detail-sheet shopping-sheet" onClick={(event) => event.stopPropagation()}>
      <button className="sheet-handle" onClick={close} aria-label="닫기"><span /></button>
      <div className="shopping-sheet-head"><span className="shopping-sheet-icon"><ShoppingBasket size={20} /></span><div><small>LOTTE MART</small><strong>장보면 좋은 리스트</strong></div><em>{done} / {lotteMartList.length}</em></div>
      <p className="sheet-subtitle">20일·22일 롯데마트에서 같이 보면 좋아요. 산 물건은 눌러 체크해요.</p>
      <ShoppingListContent bought={bought} toggleBought={toggleBought} showCartNote />
    </section>
  </div>
}

function ShoppingListContent({ bought, toggleBought, showCartNote }: { bought: Record<string, boolean>; toggleBought: (id: string) => void; showCartNote?: boolean }) {
  const [preview, setPreview] = useState<{ src: string; name: string; localName: string } | null>(null)

  useEffect(() => {
    if (!preview) return
    const handler = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopImmediatePropagation()
      setPreview(null)
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [preview])

  return <>
    <div className="shopping-list">
      {lotteMartGroups.map((group) => <section key={group.id} className="shopping-group">
        <div className="shopping-group-head"><strong>{group.title}</strong>{group.note && <p>{group.note}</p>}</div>
        {group.items.map((item) => {
          const src = `${import.meta.env.BASE_URL}${item.image}`
          return <div key={item.id} className={`shopping-item ${bought[item.id] ? 'done' : ''}`}>
            <button type="button" className="shopping-thumb" onClick={() => setPreview({ src, name: item.name, localName: item.localName })} aria-label={`${item.name} 사진 크게 보기`}>
              <img src={src} alt="" />
            </button>
            <button type="button" className="shopping-main" onClick={() => toggleBought(item.id)}>
              <span className="shopping-copy"><strong>{item.name}{item.badge && <i>{item.badge}</i>}</strong><small>{item.localName}</small><em>{item.hint}</em></span>
              <span className="checkbox">{bought[item.id] && <Check size={16} />}</span>
            </button>
          </div>
        })}
      </section>)}
      {showCartNote && <aside className="shopping-cart-note">
        <strong>{lotteMartCartNote.title}</strong>
        {lotteMartCartNote.lines.map((line) => <p key={line}>{line}</p>)}
        <em>{lotteMartCartNote.caution}</em>
      </aside>}
      <p className="shopping-footnote">사진을 눌러 크게 보고 매장 제품과 비교해요. 같은 브랜드가 없으면 비슷한 제품으로 고르면 돼요.</p>
    </div>
    {preview && <div className="image-preview-layer" role="dialog" aria-modal="true" aria-label={`${preview.name} 확대 사진`} onClick={() => setPreview(null)}>
      <figure className="image-preview" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="image-preview-close" onClick={() => setPreview(null)} aria-label="닫기"><X size={18} /></button>
        <img src={preview.src} alt={preview.name} />
        <figcaption><strong>{preview.name}</strong><small>{preview.localName}</small></figcaption>
      </figure>
    </div>}
  </>
}

function ReservationSheet({ reservation, close, showSchedule }: { reservation: Reservation; close: () => void; showSchedule: (day: number) => void }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => event.key === 'Escape' && close()
    window.addEventListener('keydown', handler)
    document.body.classList.add('modal-open')
    return () => { window.removeEventListener('keydown', handler); document.body.classList.remove('modal-open') }
  }, [close])

  return <div className="sheet-layer" role="dialog" aria-modal="true" aria-label={`${reservation.title} 예약 상세`} onClick={close}>
    <section className="detail-sheet reservation-sheet" onClick={(event) => event.stopPropagation()}>
      <button className="sheet-handle" onClick={close} aria-label="닫기"><span /></button>
      <div className="reservation-sheet-head"><span className="reservation-channel-icon"><ChannelIcon channel={reservation.channel} size={20} /></span><div><small>{reservation.channel}</small><span><Check size={12} /> 예약 확정</span></div></div>
      <h2>{reservation.title}</h2>
      <p className="sheet-subtitle">{reservation.dateLabel} · {reservation.time}</p>

      <div className="reservation-facts">
        <div><small>인원</small><strong><Users size={15} /> {reservation.party}</strong></div>
        <div><small>장소</small><strong><MapPin size={15} /> {reservation.location}</strong></div>
        {reservation.transport && <div><small>이동</small><strong><Navigation size={15} /> {reservation.transport}</strong></div>}
        {reservation.amount && <div><small>금액</small><strong><WalletCards size={15} /> {reservation.amount}</strong></div>}
        {reservation.payment && <div><small>결제</small><strong><TicketCheck size={15} /> {reservation.payment}</strong></div>}
      </div>

      <div className="reservation-notes"><strong><Info size={16} /> 예약 메모</strong>{reservation.notes.map((note) => <p key={note}>{note}</p>)}</div>
      <button className="schedule-link-button" onClick={() => showSchedule(reservation.scheduleDay)}><CalendarDays size={18} /> 이 예약이 포함된 일정 보기 <ChevronRight size={17} /></button>
    </section>
  </div>
}

export default App
