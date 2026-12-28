import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { CTABanner } from '../components/CTABanner'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  ServiceIcon,
} from '../components/Icons'
import { Reveal } from '../components/Reveal'
import { RollButton } from '../components/RollButton'
import {
  COMPANY_INFO,
  SERVICES,
  buildWhatsAppUrl,
  getServiceBySlug,
} from '../data/siteData'

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = getServiceBySlug(slug)

  useEffect(() => {
    if (service) {
      document.title = `${service.title} | Rudra Jobss OPC Pvt. Ltd.`
    }
  }, [service])

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug)
  const enquiryUrl = `/contact?service=${encodeURIComponent(service.title)}`
  const waUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.contactPerson}, I would like to enquire about ${service.title} at Rudra Jobss.`,
  )

  return (
    <>
      {/* Breadcrumb + Service Hero */}
      <section className="sd-hero">
        <div className="container">
          <nav className="sd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="sd-hero-card">
            <div className="sd-hero-copy">
              <div className="sd-hero-badges">
                <span className="service-num" style={{ marginBottom: 0 }}>
                  {service.number}
                </span>
                <span className="eyebrow-pill eyebrow-pill--white">{service.panelTitle}</span>
              </div>

              <h1 className="sd-hero-title">{service.title}</h1>
              <p className="sd-hero-desc">{service.description}</p>

              <div className="service-tags" style={{ marginTop: 22 }}>
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="sd-hero-actions">
                <RollButton to={enquiryUrl} label="Request This Service" variant="dark" size="lg" />
                <RollButton
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  label="WhatsApp Enquiry"
                  variant="wa"
                  withIcon={false}
                />
              </div>
            </div>

            <div className="sd-hero-media">
              <img src={service.heroImage} alt={service.heroImageAlt} />
              <div className="sd-hero-orb" aria-hidden="true">
                <ServiceIcon name={service.icon} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details + Sticky Enquiry Sidebar */}
      <section className="section-space section-space--compact-top">
        <div className="container">
          <div className="sd-layout">
            <div className="sd-main">
              <Reveal immediate>
                <span className="eyebrow-pill">Overview</span>
                <h2 className="sd-section-title">About {service.title}</h2>
                <p className="sd-overview-text">{service.overview}</p>
              </Reveal>

              <Reveal immediate className="sd-block">
                <span className="eyebrow-pill">What&apos;s Included</span>
                <h2 className="sd-section-title">Service Scope &amp; Support</h2>
                <div className="sd-inclusions-grid">
                  {service.inclusions.map((item) => (
                    <div key={item.title} className="sd-inclusion-card">
                      <span className="sd-check-badge" aria-hidden="true">
                        <CheckIcon size={14} />
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="sd-block">
                <span className="eyebrow-pill">Workflow</span>
                <h2 className="sd-section-title">How We Deliver This Service</h2>
                <div className="sd-steps-list">
                  {service.processNotes.map((note) => (
                    <div key={note.step} className="sd-step-row">
                      <span className="sd-step-num">{note.step}</span>
                      <div>
                        <h3>{note.title}</h3>
                        <p>{note.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="sd-block">
                <span className="eyebrow-pill">Industries</span>
                <h2 className="sd-section-title">Commonly Requested By</h2>
                <div className="sd-sector-pills">
                  {service.idealFor.map((sector) => (
                    <Link key={sector} to="/services#industries" className="sd-sector-pill">
                      {sector}
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>

            <aside className="sd-sidebar" aria-label="Quick enquiry details">
              <div className="sd-enquiry-card">
                <span className="eyebrow-pill eyebrow-pill--accent">Employer Enquiry</span>
                <h3>Need {service.title}?</h3>
                <p>
                  Share your headcount, roles, and timeline with our team to explore a suitable
                  staffing arrangement.
                </p>

                <div className="sd-contact-meta">
                  <div className="sd-meta-row">
                    <PhoneIcon size={16} />
                    <span>
                      {COMPANY_INFO.contactPerson} —{' '}
                      <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phoneDisplay}</a>
                    </span>
                  </div>
                  <div className="sd-meta-row">
                    <MailIcon size={16} />
                    <a href={`mailto:${COMPANY_INFO.email}`} className="footer-email">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <div className="sd-meta-row">
                    <ClockIcon size={16} />
                    <span>{COMPANY_INFO.officeHours}</span>
                  </div>
                </div>

                <div className="sd-sidebar-btns">
                  <RollButton
                    to={enquiryUrl}
                    label="Open Enquiry Form"
                    variant="primary"
                    fullWidth
                  />
                  <RollButton
                    href={COMPANY_INFO.phoneHref}
                    label={`Call ${COMPANY_INFO.phoneDisplay}`}
                    variant="outline-light"
                    withIcon={false}
                    fullWidth
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="sd-others section-outer-margin">
        <div className="container">
          <div className="section-head-split" style={{ marginBottom: 32 }}>
            <div>
              <span className="eyebrow-pill eyebrow-pill--white">More Services</span>
              <h2 className="section-title">Explore Other Solutions</h2>
            </div>
            <RollButton
              to="/services"
              label="All Services"
              variant="outline"
              withIcon={false}
            />
          </div>

          <div className="sd-others-grid">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="sd-other-card"
              >
                <div className="sd-other-top">
                  <span className="service-num" style={{ marginBottom: 0 }}>
                    {other.number}
                  </span>
                  <span className="sd-other-arrow" aria-hidden="true">
                    <ArrowRightIcon size={16} />
                  </span>
                </div>
                <h3>{other.title}</h3>
                <p>{other.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}

export default ServiceDetailPage
