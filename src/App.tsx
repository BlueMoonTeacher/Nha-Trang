import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownUp, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronRight,
  CircleAlert, Clock3, CloudRain, ExternalLink, Home, Info, Luggage,
  MapPin, Navigation, RefreshCw, Sparkles, Sun, ThermometerSun, TicketCheck,
  Umbrella, WalletCards, Wind,
} from 'lucide-react'
import { checklistGroups, totalScheduleItems, tripDays, type PlanItem } from './data'

type Tab = 'home' | 'schedule' | 'checklist' | 'tools'

type WeatherData = {
  current: { temperature_2m: number; apparent_temperature: number; relative_humidity_2m: number; wind_speed_10m: number; weather_code: number }
  daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[] }
}

type RateData = { date: string; rate: number }

const tabItems: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'schedule', label: '일정', icon: CalendarDays },
  { id: 'checklist', label: '준비물', icon: CheckCircle2 },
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

const formatNumber = (value: number) => new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(value)

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [selectedDay, setSelectedDay] = useState(1)
  const [selectedItem, setSelectedItem] = useState<PlanItem | null>(null)
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('nha-trang-checklist') || '{}') } catch { return {} }
  })
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [weatherError, setWeatherError] = useState(false)
  const [rate, setRate] = useState<RateData | null>(null)
  const [rateError, setRateError] = useState(false)
  const [vndAmount, setVndAmount] = useState(100000)

  const checklistTotal = checklistGroups.reduce((sum, group) => sum + group.items.length, 0)
  const checklistDone = Object.values(checked).filter(Boolean).length
  const reservationItems = checklistGroups[0].items
  const reservationDone = reservationItems.filter((item) => checked[item.id]).length

  useEffect(() => {
    localStorage.setItem('nha-trang-checklist', JSON.stringify(checked))
  }, [checked])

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

  const countdown = useMemo(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const start = new Date('2026-08-19T00:00:00')
    return Math.ceil((start.getTime() - today.getTime()) / 86400000)
  }, [])

  const nextTodo = reservationItems.find((item) => !checked[item.id])

  const goTab = (tab: Tab) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openMap = (query: string) => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer')

  return (
    <div className="app-shell">
      <main>
        {activeTab === 'home' && <HomeView countdown={countdown} weather={weather} checklistDone={checklistDone} checklistTotal={checklistTotal} reservationDone={reservationDone} nextTodo={nextTodo?.label} checked={checked} toggleCheck={(id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }))} goTab={goTab} setSelectedDay={setSelectedDay} />}
        {activeTab === 'schedule' && <ScheduleView selectedDay={selectedDay} setSelectedDay={setSelectedDay} setSelectedItem={setSelectedItem} openMap={openMap} />}
        {activeTab === 'checklist' && <ChecklistView checked={checked} setChecked={setChecked} total={checklistTotal} done={checklistDone} />}
        {activeTab === 'tools' && <ToolsView weather={weather} weatherError={weatherError} refreshWeather={loadWeather} rate={rate} rateError={rateError} refreshRate={loadRate} amount={vndAmount} setAmount={setVndAmount} />}
      </main>

      <nav className="bottom-nav" aria-label="주요 메뉴">
        {tabItems.map(({ id, label, icon: Icon }) => (
          <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => goTab(id)}>
            <Icon size={21} strokeWidth={activeTab === id ? 2.6 : 2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {selectedItem && <DetailSheet item={selectedItem} close={() => setSelectedItem(null)} openMap={openMap} />}
    </div>
  )
}

type HomeProps = {
  countdown: number; weather: WeatherData | null; checklistDone: number; checklistTotal: number; reservationDone: number; nextTodo?: string
  checked: Record<string, boolean>; toggleCheck: (id: string) => void; goTab: (tab: Tab) => void; setSelectedDay: (day: number) => void
}

function HomeView({ countdown, weather, checklistDone, checklistTotal, reservationDone, nextTodo, checked, toggleCheck, goTab, setSelectedDay }: HomeProps) {
  const todayWeather = weather?.current
  const tripStarted = countdown <= 0
  return <div className="view home-view">
    <section className="hero">
      <img src="/nha-trang-hero.png" alt="노을이 비치는 나트랑 바다" />
      <div className="hero-shade" />
      <div className="hero-top"><span>우리 가족 여행</span><span className="live-dot">LIVE PLAN</span></div>
      <div className="hero-content">
        <p className="eyebrow">VIETNAM · NHA TRANG</p>
        <h1>여섯 명의<br />여름 휴가</h1>
        <div className="hero-meta">
          <div><CalendarDays size={17} /><span>2026. 8. 19 — 22</span></div>
          <div><MapPin size={17} /><span>나트랑 · 판랑</span></div>
        </div>
      </div>
      <div className="countdown"><strong>{tripStarted ? '여행 중' : `D-${countdown}`}</strong><span>{tripStarted ? '함께 즐겨요!' : '설레는 여행까지'}</span></div>
    </section>

    <div className="content-stack overlap">
      <section className="status-row">
        <button className="mini-status" onClick={() => goTab('tools')}>
          <span className="status-icon sun"><Sun size={21} /></span>
          <span><small>나트랑 지금</small><strong>{todayWeather ? `${Math.round(todayWeather.temperature_2m)}° · ${weatherLabel(todayWeather.weather_code)}` : '날씨 불러오는 중'}</strong></span>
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
        <div className="booking-top"><span className="round-icon"><TicketCheck size={20} /></span><div><small>예약 체크</small><strong>{reservationDone} / 7 완료</strong></div><div className="progress-ring" style={{ '--value': `${reservationDone / 7 * 100}%` } as React.CSSProperties}><span>{Math.round(reservationDone / 7 * 100)}%</span></div></div>
        {nextTodo ? <button className="next-task" onClick={() => goTab('checklist')}><span><CircleAlert size={17} /> 다음으로 챙길 것</span><strong>{nextTodo}</strong><ChevronRight size={17} /></button> : <div className="all-done"><Sparkles size={18} /> 중요한 예약을 모두 챙겼어요!</div>}
      </section>

      <section>
        <div className="section-heading"><div><p className="eyebrow coral">DON'T FORGET</p><h2>먼저 챙겨요</h2></div><button onClick={() => goTab('checklist')}>전체 보기 <ChevronRight size={16} /></button></div>
        <div className="quick-checks">
          {checklistGroups[0].items.slice(0, 3).map((item) => <button key={item.id} onClick={() => toggleCheck(item.id)} className={checked[item.id] ? 'done' : ''}><span className="checkbox">{checked[item.id] && <Check size={15} />}</span><span>{item.label}</span></button>)}
        </div>
      </section>

      <p className="footer-note">우리 가족의 즐거운 나트랑 여행을 위해 🌴</p>
    </div>
  </div>
}

function ScheduleView({ selectedDay, setSelectedDay, setSelectedItem, openMap }: { selectedDay: number; setSelectedDay: (value: number) => void; setSelectedItem: (item: PlanItem) => void; openMap: (query: string) => void }) {
  const day = tripDays[selectedDay]
  return <div className="view page-view">
    <header className="page-header dark-header"><p className="eyebrow">OUR JOURNEY</p><h1>전체 일정</h1><p>{totalScheduleItems}개의 순간, 하나의 가족 여행</p></header>
    <div className="sticky-days">
      {tripDays.map((item, index) => <button key={item.date} className={selectedDay === index ? 'active' : ''} onClick={() => setSelectedDay(index)}><small>{item.weekday}요일</small><strong>{item.dateLabel}</strong><span>{item.theme}</span></button>)}
    </div>
    <div className="schedule-content">
      <div className="day-title"><div><span>DAY {selectedDay + 1}</span><h2>{day.theme}</h2><p>{day.summary}</p></div><div className="date-badge"><strong>{day.dateLabel.split('.')[1]}</strong><small>AUG</small></div></div>
      <div className="timeline">
        {day.items.map((item, index) => <article key={item.id} className={`timeline-item ${item.highlight ? 'highlight' : ''}`}>
          <div className="timeline-rail"><span className="time">{item.time}</span><i>{index + 1}</i></div>
          <button className="timeline-card" onClick={() => setSelectedItem(item)}>
            <div className="timeline-card-top"><div><h3>{item.title}</h3>{item.subtitle && <p>{item.subtitle}</p>}</div>{item.action && <span className={`action-chip action-${item.action}`}>{item.action}</span>}</div>
            {(item.duration || item.transport) && <div className="item-meta">{item.duration && <span><Clock3 size={14} />{item.duration}</span>}{item.transport && <span><Navigation size={14} />{item.transport}</span>}</div>}
            {item.highlight && <div className="change-note"><Info size={15} /> 변경된 최신 일정</div>}
            <div className="card-actions"><span>자세히 보기 <ChevronRight size={15} /></span>{item.mapQuery && <button onClick={(event) => { event.stopPropagation(); openMap(item.mapQuery!) }}><MapPin size={15} /> 지도</button>}</div>
          </button>
        </article>)}
      </div>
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
          {isOpen && <div className="group-items">{group.items.map((item) => <button key={item.id} className={`check-item ${checked[item.id] ? 'done' : ''}`} onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}><span className="checkbox">{checked[item.id] && <Check size={16} />}</span><span className="check-copy"><strong>{item.label}</strong>{item.note && <small>{item.note}</small>}</span>{item.priority && !checked[item.id] && <em>중요</em>}</button>)}</div>}
        </section>
      })}
    </div>
    {done > 0 && <button className="reset-button" onClick={() => setChecked({})}>체크 항목 초기화</button>}
  </div>
}

function ToolsView({ weather, weatherError, refreshWeather, rate, rateError, refreshRate, amount, setAmount }: { weather: WeatherData | null; weatherError: boolean; refreshWeather: () => Promise<void>; rate: RateData | null; rateError: boolean; refreshRate: () => Promise<void>; amount: number; setAmount: (value: number) => void }) {
  const converted = rate ? amount * rate.rate : 0
  return <div className="view page-view tools-view">
    <header className="page-header dark-header"><p className="eyebrow">LOCAL COMPANION</p><h1>현지 도구</h1><p>날씨부터 환율까지, 여행 중 바로 확인해요.</p></header>
    <div className="tools-content">
      <section className="weather-card">
        <div className="tool-heading"><div><span className="tool-icon"><ThermometerSun size={21} /></span><div><small>실시간 날씨</small><h2>나트랑</h2></div></div><button aria-label="날씨 새로고침" onClick={() => void refreshWeather()}><RefreshCw size={18} /></button></div>
        {weather ? <><div className="current-weather"><div><strong>{Math.round(weather.current.temperature_2m)}°</strong><span>{weatherLabel(weather.current.weather_code)}</span><small>체감 {Math.round(weather.current.apparent_temperature)}°</small></div><Sun size={72} strokeWidth={1.25} /></div>
          <div className="weather-stats"><span><Umbrella size={17} /><small>습도</small><strong>{weather.current.relative_humidity_2m}%</strong></span><span><Wind size={17} /><small>바람</small><strong>{Math.round(weather.current.wind_speed_10m)} km/h</strong></span><span><CloudRain size={17} /><small>오늘 비</small><strong>{weather.daily.precipitation_probability_max[0]}%</strong></span></div>
          <div className="forecast-strip">{weather.daily.time.slice(0, 5).map((date, index) => <div key={date}><small>{index === 0 ? '오늘' : new Date(`${date}T00:00:00`).toLocaleDateString('ko-KR', { weekday: 'short' })}</small><Sun size={19} /><strong>{Math.round(weather.daily.temperature_2m_max[index])}°</strong><span>{Math.round(weather.daily.temperature_2m_min[index])}°</span></div>)}</div>
          <p className="source-note">Open-Meteo 제공 · 예보는 수시로 바뀔 수 있어요</p></> : <div className="tool-loading">{weatherError ? <><CircleAlert size={22} /><span>날씨를 불러오지 못했어요.</span><button onClick={() => void refreshWeather()}>다시 시도</button></> : <><RefreshCw size={22} className="spin" /><span>나트랑 날씨 확인 중…</span></>}</div>}
      </section>

      <section className="converter-card">
        <div className="tool-heading"><div><span className="tool-icon coral-bg"><ArrowDownUp size={20} /></span><div><small>오늘의 환율</small><h2>동 ↔ 원 계산기</h2></div></div><button aria-label="환율 새로고침" onClick={() => void refreshRate()}><RefreshCw size={18} /></button></div>
        {rate ? <><label className="money-input"><span><i>₫</i><small>베트남 동 VND</small></span><input inputMode="numeric" value={amount || ''} onChange={(event) => setAmount(Number(event.target.value.replace(/\D/g, '')))} aria-label="베트남 동 금액" /></label>
          <div className="swap-line"><span /><i><ArrowDownUp size={16} /></i><span /></div>
          <div className="money-result"><span><i>₩</i><small>한국 원 KRW</small></span><strong>{formatNumber(converted)}원</strong></div>
          <div className="quick-amounts">{[100000, 500000, 1000000, 2000000].map((value) => <button key={value} className={amount === value ? 'active' : ''} onClick={() => setAmount(value)}>{value / 10000}만 동</button>)}</div>
          <p className="source-note">1만 동 ≈ {formatNumber(10000 * rate.rate)}원 · {rate.date} 기준 · 실제 결제 환율과 다를 수 있어요</p></> : <div className="tool-loading">{rateError ? <><CircleAlert size={22} /><span>환율을 불러오지 못했어요.</span><button onClick={() => void refreshRate()}>다시 시도</button></> : <><RefreshCw size={22} className="spin" /><span>환율 확인 중…</span></>}</div>}
      </section>

      <section className="tips-card"><div className="tool-heading"><div><span className="tool-icon yellow-bg"><Sparkles size={20} /></span><div><small>알아두면 좋아요</small><h2>현지 메모</h2></div></div></div>
        <div className="tip-list"><div><span>🚕</span><p><strong>이동은 Grab</strong><small>탑승 전 차량 번호를 꼭 확인해요.</small></p></div><div><span>💵</span><p><strong>0 하나 빼고 ÷ 2</strong><small>10만 동은 약 5천 원으로 빠르게 계산해요.</small></p></div><div><span>🛕</span><p><strong>사원 복장 주의</strong><small>어깨와 무릎을 가릴 얇은 옷을 챙겨요.</small></p></div></div>
      </section>
      <a className="emergency-link" href="tel:+82232100404"><span><strong>영사안전콜센터 · 24시간</strong><small>사건·사고 긴급상담 +82-2-3210-0404</small></span><ExternalLink size={18} /></a>
    </div>
  </div>
}

function DetailSheet({ item, close, openMap }: { item: PlanItem; close: () => void; openMap: (query: string) => void }) {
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
      {(item.duration || item.transport) && <div className="sheet-meta">{item.duration && <span><Clock3 size={17} />{item.duration}</span>}{item.transport && <span><Navigation size={17} />{item.transport}</span>}</div>}
      {item.description && <p className="sheet-description">{item.description}</p>}
      {item.tips && <div className="tip-box"><strong><Info size={17} /> 꼭 확인해요</strong>{item.tips.map((tip) => <p key={tip}>{tip}</p>)}</div>}
      {item.mapQuery && <button className="map-button" onClick={() => openMap(item.mapQuery!)}><MapPin size={18} /> Google 지도에서 보기 <ExternalLink size={16} /></button>}
    </section>
  </div>
}

export default App
