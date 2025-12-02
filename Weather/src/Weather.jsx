import { useState } from 'react'
import './Weather.css'

const Weather = () => {
  const envKey = import.meta.env.VITE_OPENWEATHER_API_KEY || ''
  const [city, setCity] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchWeather(e) {
    e?.preventDefault()
    setError('')
    setData(null)

    if (!envKey) {
      setError("API key missing!")
      return
    }

    if (!city.trim()) {
      setError('Please enter a city name')
      return
    }

    try {
      setLoading(true)

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${envKey}&units=metric`

      const res = await fetch(url)
      const json = await res.json()

      if (!res.ok) throw new Error(json.message || 'Failed to fetch weather')

      setData(json)
    } catch (err) {
      setError(err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  function prettyTemp(t) {
    if (t === undefined || t === null) return '--'
    return `${Math.round(t)}°C`
  }

  return (
    <div className="weather-root">
      <header className="weather-header">
        <h1>Weather Checker</h1>
      </header>

      <form onSubmit={fetchWeather} className="weather-form">

        <label className="input-row">
          <span>City</span>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., New Delhi, London, Tokyo"
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Fetching...' : 'Get Weather'}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setCity('')
              setData(null)
              setError('')
            }}
          >
            Reset
          </button>
        </div>
      </form>

      {error && <div className="error">{error}</div>}

      {data && (
        <div className="weather-card">
          <div className="row">
            <div className="big">{data.name}, {data.sys?.country}</div>
            <div className="temp">{prettyTemp(data.main?.temp)}</div>
          </div>
          <div className="row small">
            <div className="desc">{data.weather?.[0]?.description}</div>
            <div>Humidity: {data.main?.humidity}%</div>
            <div>Wind: {Math.round(data.wind?.speed || 0)} m/s</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Weather