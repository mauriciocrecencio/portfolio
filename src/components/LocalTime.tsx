import { useEffect, useState } from 'react'

const fmt = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Sao_Paulo',
})

/** Current time in Curitiba, refreshed on the minute boundary. */
export default function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let interval: number | undefined
    // align to the next minute, then tick every 60s
    const timeout = window.setTimeout(() => {
      setNow(new Date())
      interval = window.setInterval(() => setNow(new Date()), 60_000)
    }, 60_000 - (Date.now() % 60_000))
    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [])

  return <time className="tabular-nums">{fmt.format(now)} GMT−3</time>
}
