import { useCallback, useEffect, useState } from 'react'
import { GALLERY_ITEMS } from '../data/siteData'
import { ArrowRightIcon, CloseIcon } from './Icons'
import { Reveal } from './Reveal'

export function PlacementGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)

  const closeLightbox = useCallback(() => setActiveIndex(null), [])
  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length))
  }, [])
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    )
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') showNext()
      if (e.key === 'ArrowLeft') showPrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, closeLightbox, showNext, showPrev])

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null

  return (
    <section className="gallery-section section-outer-margin" id="gallery">
      <div className="container">
        <Reveal className="section-head-split gallery-head">
          <div>
            <span className="eyebrow-pill">Gallery &amp; Highlights</span>
            <h2 className="section-title">Placements &amp; Campus Drives</h2>
            <p className="section-subtitle">
              Real moments from candidate placements in 102 services, college placement drives, and
              mega job fairs organised with Anudip Foundation.
            </p>
          </div>
          <button
            type="button"
            className="gallery-pause-btn"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
          >
            {paused ? 'Resume Slide' : 'Pause Slide'}
          </button>
        </Reveal>
      </div>

      <div
        className={`gallery-marquee-wrap${paused ? ' is-paused' : ''}`}
        aria-label="Scrolling gallery of Rudra Jobss placements and job fairs"
      >
        <div className="gallery-marquee-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="gallery-marquee-group"
              aria-hidden={dupIndex === 1 ? 'true' : undefined}
            >
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={`${dupIndex}-${item.id}`}
                  type="button"
                  className="gallery-card"
                  tabIndex={dupIndex === 1 ? -1 : 0}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View full image: ${item.title}`}
                >
                  <div className="gallery-card-media">
                    <img
                      src={item.image}
                      alt={dupIndex === 0 ? item.alt : ''}
                      style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="gallery-card-tag">{item.tag}</span>
                  </div>
                  <div className="gallery-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="modal-backdrop lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox()
          }}
        >
          <div className="lightbox-panel">
            <button
              type="button"
              className="modal-close lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image preview"
            >
              <CloseIcon size={20} />
            </button>

            <div className="lightbox-img-wrap">
              <img src={activeItem.image} alt={activeItem.alt} />
            </div>

            <div className="lightbox-footer">
              <div>
                <span className="eyebrow-pill" style={{ marginBottom: 8 }}>
                  {activeItem.tag}
                </span>
                <h3 id="lightbox-title">{activeItem.title}</h3>
                <p>{activeItem.subtitle}</p>
              </div>

              <div className="lightbox-nav">
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-nav-btn--prev"
                  onClick={showPrev}
                  aria-label="Previous photo"
                >
                  <ArrowRightIcon size={18} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={showNext}
                  aria-label="Next photo"
                >
                  <ArrowRightIcon size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
