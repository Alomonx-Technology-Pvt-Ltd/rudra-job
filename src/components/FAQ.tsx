import { useState } from 'react'
import { FAQ_ITEMS } from '../data/siteData'
import { ChevronDownIcon } from './Icons'
import { Reveal } from './Reveal'
import { RollButton } from './RollButton'

interface FAQProps {
  ctaLabel?: string
  ctaTo?: string
}

export function FAQ({ ctaLabel = 'Contact Us', ctaTo = '/contact' }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number>(0)

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section className="section-space faq-band" id="faq">
      <div className="container">
        <div className="faq-grid">
          <Reveal className="faq-intro-col">
            <span className="eyebrow-pill eyebrow-pill--white">FAQ</span>
            <h2 className="section-title" style={{ marginBottom: 28 }}>
              Frequently Asked Questions (FAQs)
            </h2>
            <RollButton to={ctaTo} label={ctaLabel} variant="dark" size="lg" />
          </Reveal>

          <Reveal className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              return (
                <div key={item.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                  >
                    <span>
                      {idx + 1}. {item.question}
                    </span>
                    <span className="faq-chevron" aria-hidden="true">
                      <ChevronDownIcon size={18} />
                    </span>
                  </button>
                  <div className="faq-answer" id={panelId} role="region">
                    <div className="faq-answer-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
