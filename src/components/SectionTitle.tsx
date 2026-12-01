interface SectionTitleProps {
  eyebrow?: string
  children: React.ReactNode
  description?: string
}

export default function SectionTitle({ eyebrow, children, description }: SectionTitleProps) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && <p className="t-mono mb-4">{eyebrow}</p>}
      <h2 className="t-section">{children}</h2>
      {description && (
        <p className="mt-4 text-[17px] leading-relaxed text-ink-700">{description}</p>
      )}
    </div>
  )
}
