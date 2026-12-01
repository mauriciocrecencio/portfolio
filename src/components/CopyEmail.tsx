import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useApp } from '../context/AppContext'

/** Email with a copy button; the label crossfades with a touch of blur so the swap reads as one object. */
export default function CopyEmail({ email }: { email: string }) {
  const { t } = useApp()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="email-row">
      <a href={`mailto:${email}`} className="link-underline !text-[clamp(18px,2vw,24px)]">{email}</a>
      <button type="button" className="copy-btn" data-copied={copied} onClick={copy}>
        <span key={String(copied)} className="copy-btn-label">
          {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
          {copied ? t.home.copied : t.home.copy}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">{copied ? t.home.copied : ''}</span>
    </div>
  )
}
