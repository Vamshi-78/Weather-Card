import React, { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'weatherCards:v1'

// Simple inline SVG icons
const Icon = ({ type, className = '' }) => {
  const icons = {
    clear: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <path fill="currentColor" d="M6 12a6 6 0 1112 0 6 6 0 01-12 0zm6-9a9 9 0 100 18 9 9 0 000-18z" />
        <path fill="#ffd54f" d="M12 6l1.2 3.2H16l-2.6 1.9L14.6 15 12 13.1 9.4 15l.2-3.9L7 9.2h2.8L12 6z" />
      </svg>
    ),
    sun: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="M4.2 4.2l1.4 1.4" />
          <path d="M18.4 18.4l1.4 1.4" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="M4.2 19.8l1.4-1.4" />
          <path d="M18.4 5.6l1.4-1.4" />
        </g>
      </svg>
    ),
    cloud: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <path fill="currentColor" d="M19 18H7a4 4 0 010-8 5 5 0 019.9 1A3.5 3.5 0 0119 18z" />
      </svg>
    ),
    rain: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <path fill="currentColor" d="M20 13a4 4 0 00-4-4 5 5 0 00-9.9 1A3.5 3.5 0 006 18h12" />
        <g fill="#4fc3f7">
          <path d="M8.5 20.5l-.9 1.6" />
          <path d="M11.5 20.5l-.9 1.6" />
          <path d="M14.5 20.5l-.9 1.6" />
        </g>
      </svg>
    ),
    snow: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <path fill="currentColor" d="M20 13a4 4 0 00-4-4 5 5 0 00-9.9 1A3.5 3.5 0 006 18h12" />
        <g stroke="#90caf9" strokeWidth="1.5" strokeLinecap="round">
          <path d="M8 20h0" />
          <path d="M12 20h0" />
          <path d="M16 20h0" />
        </g>
      </svg>
    ),
    fog: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <path fill="currentColor" d="M3 13h18v2H3zM5 17h14v2H5zM7 9h10v2H7z" />
      </svg>
    ),
    thunder: (
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden>
        <path fill="currentColor" d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
      </svg>
    ),
  }
  return <span className={className}>{icons[type] || icons.sun}</span>
}

function relativeTime(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000)
  if (diff < 5) return 'just now'
  if (diff < 60) return `${diff} sec ago`
  const mins = Math.floor(diff / 60)
  if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'} ago`
  const hrs = Math.floor(mins / 60)
  return `${hrs} hr${hrs === 1 ? '' : 's'} ago`
}

function conditionToIcon(cond) {
  if (!cond) return 'sun'
  const s = cond.toLowerCase()
  if (s.includes('rain') || s.includes('drizzle')) return 'rain'
  if (s.includes('snow')) return 'snow'
  if (s.includes('cloud') || s.includes('overcast')) return 'cloud'
  if (s.includes('thunder') || s.includes('storm')) return 'thunder'
  if (s.includes('fog') || s.includes('haze') || s.includes('mist')) return 'fog'
  if (s.includes('clear') || s.includes('sun')) return 'sun'
  return 'sun'
}

function WeatherForm({ onAdd }) {
  const initial = {
    city: '',
    country: '',
    unit: 'C',
    temp: '',
    feelsLike: '',
    condition: '',
    humidity: '',
    wind: '',
  }
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const windUnit = form.unit === 'C' ? 'km/h' : 'mph'

  function validate() {
    const e = {}
    if (!form.city.trim()) e.city = 'City is required.'
    if (form.humidity) {
      const h = Number(form.humidity)
      if (Number.isNaN(h) || h < 0 || h > 100) e.humidity = 'Humidity must be 0–100.'
    }
    if (form.temp && Number.isNaN(Number(form.temp))) e.temp = 'Temperature must be a number.'
    if (form.feelsLike && Number.isNaN(Number(form.feelsLike))) e.feelsLike = 'Feels like must be a number.'
    if (form.wind && Number.isNaN(Number(form.wind))) e.wind = 'Wind must be a number.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const now = Date.now()
    onAdd({
      id: `${now}-${Math.random().toString(36).slice(2, 9)}`,
      city: form.city.trim(),
      country: form.country.trim().toUpperCase(),
      unit: form.unit,
      temp: form.temp === '' ? null : Number(form.temp),
      feelsLike: form.feelsLike === '' ? null : Number(form.feelsLike),
      condition: form.condition.trim(),
      humidity: form.humidity === '' ? null : Number(form.humidity),
      wind: form.wind === '' ? null : Number(form.wind),
      updatedAt: now,
    })
    setForm(initial)
    setErrors({})
  }

  return (
    <form className="wf-form" onSubmit={handleSubmit} noValidate>
      <div className="wf-row">
        <label>
          City*<input name="city" value={form.city} onChange={handleChange} aria-invalid={!!errors.city} aria-describedby={errors.city ? 'err-city' : undefined} />
          {errors.city && <div id="err-city" className="err">{errors.city}</div>}
        </label>
        <label>
          Country<label className="hint">code</label>
          <input name="country" value={form.country} onChange={handleChange} placeholder="US" />
        </label>
        <label>
          Unit
          <select name="unit" value={form.unit} onChange={handleChange}>
            <option value="C">°C</option>
            <option value="F">°F</option>
          </select>
        </label>
      </div>

      <div className="wf-row">
        <label>
          Temperature
          <input name="temp" value={form.temp} onChange={handleChange} placeholder="e.g. 21" />
          {errors.temp && <div className="err">{errors.temp}</div>}
        </label>
        <label>
          Feels like
          <input name="feelsLike" value={form.feelsLike} onChange={handleChange} />
          {errors.feelsLike && <div className="err">{errors.feelsLike}</div>}
        </label>
        <label>
          Condition
          <input name="condition" value={form.condition} onChange={handleChange} placeholder="rainy, haze, clear" />
        </label>
      </div>

      <div className="wf-row">
        <label>
          Humidity
          <input name="humidity" value={form.humidity} onChange={handleChange} placeholder="50" />
          {errors.humidity && <div className="err">{errors.humidity}</div>}
        </label>
        <label>
          Wind <span className="hint">({windUnit})</span>
          <input name="wind" value={form.wind} onChange={handleChange} placeholder="5.5" />
          {errors.wind && <div className="err">{errors.wind}</div>}
        </label>
        <div className="wf-actions">
          <button type="submit" className="btn-primary">Add</button>
        </div>
      </div>
    </form>
  )
}

function WeatherCard({ card, onRemove }) {
  const icon = conditionToIcon(card.condition)
  const temp = card.temp == null ? '—' : Math.round(card.temp) + '°' + card.unit
  const feels = card.feelsLike == null ? null : Math.round(card.feelsLike)
  const humidity = card.humidity == null ? null : `${Math.round(card.humidity)}%`
  const wind = card.wind == null ? null : `${Number(card.wind).toFixed(1)} ${card.unit === 'C' ? 'km/h' : 'mph'}`

  return (
    <article className="card" aria-labelledby={`t-${card.id}`}>
      <div className="card-top">
        <div className="card-icon"><Icon type={icon} /></div>
        <div className="card-main">
          <h3 id={`t-${card.id}`}>{card.city}{card.country ? `, ${card.country}` : ''}</h3>
          <div className="card-temp">{temp}</div>
        </div>
        <button className="btn-remove" aria-label={`Remove ${card.city}`} onClick={() => onRemove(card.id)}>✕</button>
      </div>

      <div className="card-meta">
        {feels != null && <div>Feels like <strong>{feels}°</strong></div>}
        {card.condition && <div className="muted">{card.condition}</div>}
        {humidity && <div>Humidity <strong>{humidity}</strong></div>}
        {wind && <div>Wind <strong>{wind}</strong></div>}
      </div>

      <div className="card-foot muted">Updated {relativeTime(card.updatedAt)}</div>
    </article>
  )
}

export default function App() {
  const [cards, setCards] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
    } catch (e) {
      // ignore localStorage errors
    }
  }, [cards])

  // tick every 30s to update relative times
  useEffect(() => {
    const id = setInterval(() => {
      setCards((c) => c.map((x) => ({ ...x })))
    }, 30000)
    return () => clearInterval(id)
  }, [])

  function addCard(card) {
    setCards((s) => [card, ...s])
  }

  function removeCard(id) {
    setCards((s) => s.filter((c) => c.id !== id))
  }

  function clearAll() {
    if (!cards.length) return
    if (window.confirm('Clear all weather cards? This cannot be undone.')) {
      setCards([])
    }
  }

  const sample = useMemo(() => ({ city: 'London', country: 'GB', unit: 'C', temp: 18, feelsLike: 16, condition: 'light rain', humidity: 82, wind: 8.2, updatedAt: Date.now() }), [])

  return (
    <div className="app-root">
      <header className="top">
        <h1>Weather Cards</h1>
        <div className="top-actions">
          <button onClick={() => setCards((s) => [sample, ...s])} className="btn-ghost">Add sample</button>
          <button onClick={clearAll} className="btn-danger">Clear all</button>
        </div>
      </header>

      <main>
        <WeatherForm onAdd={addCard} />

        {cards.length === 0 ? (
          <section className="empty">
            <div className="empty-panel">
              <h2>No weather cards yet</h2>
              <p>Use the form above to add a city. City is required. Numbers should be numeric. Cards are saved locally and persist across refreshes.</p>
              <p className="muted">Try adding London, US or your local city.</p>
            </div>
          </section>
        ) : (
          <section className="grid" aria-live="polite">
            {cards.map((c) => (
              <WeatherCard key={c.id} card={c} onRemove={removeCard} />
            ))}
          </section>
        )}
      </main>

      <footer className="note muted">No network calls • Local only • Fast first paint</footer>
    </div>
  )
}
