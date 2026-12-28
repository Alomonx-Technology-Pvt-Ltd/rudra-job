import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY_INFO, SERVICES } from '../data/siteData'
import { ArrowRightIcon, CloseIcon, PhoneIcon } from './Icons'
import { RollButton } from './RollButton'

const WELCOME_STORAGE_KEY = 'rudra_jobss_welcome_seen_v1'
const FEATURED_SHORTCUTS = SERVICES.slice(0, 4)

function hasSeenWelcome(): boolean {
  try {
    return window.localStorage.getItem(WELCOME_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function markWelcomeSeen(): void {
  try {
    window.localStorage.setItem(WELCOME_STORAGE_KEY, '1')
  } catch {
    // Ignore storage errors (private browsing or blocked storage)
  }
}

export function WelcomePopup() {
  const [open, setOpen] = useState(false)

  const handleClose = useCallback(() => {
    markWelcomeSeen()
    setOpen(false)
  }, [])

  useEffect(() => {
    if (hasSeenWelcome()) return
    const timer = window.setTimeout(() => {
      setOpen(true)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, handleClose])

  if (!open) return null

  return (
    <div
      className="welcome-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="welcome-modal">
        <button
          type="button"
          className="modal-close"
          onClick={handleClose}
          aria-label="Close welcome popup"
        >
          <CloseIcon size={20} />
        </button>

        <div className="welcome-brand-row">
          <img
            src="/assets/rudra-logo-mark.png"
            alt=""
            className="welcome-logo-mark"
            aria-hidden="true"
          />
          <div>
            <span className="welcome-brand-name">RUDRA JOBSS</span>
            <span className="welcome-brand-sub">{COMPANY_INFO.subtitle}</span>
          </div>
        </div>

        <span className="eyebrow-pill welcome-eyebrow">Welcome to Rudra Jobss</span>

        <h2 id="welcome-popup-title" className="welcome-title">
          Your Workforce.
          <br />
          Our Responsibility.
        </h2>

        <p className="welcome-desc">
          Reliable manpower supply, recruitment, payroll, and staffing solutions tailored for
          growing businesses. Explore our core services or share your requirement directly.
        </p>

        <div className="welcome-shortcuts" aria-label="Quick service links">
          {FEATURED_SHORTCUTS.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="welcome-shortcut-chip"
              onClick={handleClose}
            >
              <span>{service.title}</span>
              <ArrowRightIcon size={13} />
            </Link>
          ))}
        </div>

        <div className="welcome-actions">
          <RollButton
            to="/contact"
            label="Hire Manpower"
            variant="primary"
            onClick={handleClose}
          />
          <RollButton
            to="/services"
            label="Explore Services"
            variant="outline"
            withIcon={false}
            onClick={handleClose}
          />
        </div>

        <div className="welcome-footer">
          <a href={COMPANY_INFO.phoneHref} className="welcome-phone">
            <PhoneIcon size={14} />
            <span>
              {COMPANY_INFO.contactPerson}: {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.officeHoursShort})
            </span>
          </a>
          <button type="button" className="welcome-dismiss" onClick={handleClose}>
            Continue to Website
          </button>
        </div>
      </div>
    </div>
  )
}
