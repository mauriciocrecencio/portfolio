import { Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import Reveal from './Reveal'
import { useApp } from '../context/AppContext'

/**
 * The principle, told as a code review: the old belief is struck out, the new
 * one is written in line by line. Plays once, when the block scrolls in —
 * the motion explains the change, it isn't decoration.
 */
export default function PrincipleDiff() {
  const { t, lang } = useApp()
  const h = t.home
  const added = h.principleNew

  return (
    <Reveal>
      <figure className="diff" aria-label={h.principle}>
        <div className="diff-head" aria-hidden="true">
          <span>{lang === 'pt' ? 'principio.md' : 'principle.md'}</span>
          <span className="diff-count">
            <span className="add">+{added.length}</span> <span className="del">−1</span>
          </span>
        </div>
        <div className="diff-body" aria-hidden="true">
          <div className="diff-row del">
            <span className="diff-ln">1</span>
            <span className="diff-sign">−</span>
            <span className="diff-text"><span className="diff-strike">{h.principleOld}</span></span>
          </div>
          {added.map((line, i) => (
            <div key={line} className="diff-row add" style={{ '--d': `${i * 90}ms` } as CSSProperties}>
              <span className="diff-ln">{i + 1}</span>
              <span className="diff-sign">+</span>
              <span className="diff-text">{line}</span>
            </div>
          ))}
        </div>
        <figcaption className="diff-foot">
          <span className="diff-ok">
            <Check size={14} aria-hidden="true" /> {h.reviewNote}
          </span>
          <span className="hidden sm:inline">@mauriciocrecencio</span>
        </figcaption>
      </figure>
    </Reveal>
  )
}
