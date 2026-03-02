import { useEffect, useState } from 'react'
import './index.css'

const heroBackgroundImage =
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=80'

const doctorImage =
  'https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=900&q=80'

const beforeAfterCases = [
  {
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    title: 'Teeth Whitening Transformation',
    quote: '"My smile looks brighter and natural. The process was quick and comfortable." - Emily R.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=900&q=80',
    title: 'Cosmetic Smile Makeover',
    quote:
      '"Dr. Harrington explained every step. I finally feel confident in photos again." - James L.',
  },
]

const patientReviews = [
  {
    name: 'Sophia M.',
    location: 'San Diego, CA',
    quote:
      'Harborview Dental Care is the first clinic where my whole family actually feels relaxed. Clean office, great team, and excellent results.',
    headshot:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=220&q=80',
  },
  {
    name: 'Daniel K.',
    location: 'La Jolla, CA',
    quote:
      'I needed urgent treatment and they got me in fast. Dr. Harrington was thorough, calm, and genuinely caring.',
    headshot:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=220&q=80',
  },
  {
    name: 'Olivia T.',
    location: 'Pacific Beach, CA',
    quote:
      'From Invisalign consult to follow-ups, everything was smooth and professional. You can tell this team puts patients first.',
    headshot:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=220&q=80',
  },
]

const clinicServices = [
  {
    icon: '✨',
    title: 'Teeth Whitening',
    description: 'Professional in-office whitening for a brighter, natural-looking smile in fewer visits.',
  },
  {
    icon: '🦷',
    title: 'Dental Implants',
    description: 'Long-term tooth replacement designed for function, comfort, and confident aesthetics.',
  },
  {
    icon: '😁',
    title: 'Invisalign',
    description: 'Clear aligner treatment plans tailored for adults and teens with modern digital scans.',
  },
  {
    icon: '🩺',
    title: 'Root Canal',
    description: 'Gentle endodontic care to relieve pain, save natural teeth, and restore oral health.',
  },
  {
    icon: '🌟',
    title: 'Cosmetic Dentistry',
    description: 'Custom veneers, bonding, and smile design to improve harmony and confidence.',
  },
  {
    icon: '🚨',
    title: 'Emergency Care',
    description: 'Same-week urgent appointments for tooth pain, trauma, infection, or dental injuries.',
  },
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsHeaderScrolled(window.scrollY > 8)
    }

    window.addEventListener('scroll', onScroll)
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`site-header ${isHeaderScrolled ? 'is-scrolled' : ''}`}>
        <div className="header-shell">
          <a className="header-logo" href="#hero">
            <span>Harborview Dental Care</span>
            <small>Family & Cosmetic Dentistry</small>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-right">
            <a className="header-phone" href="tel:+16194827745">
              Call Now: (619) 482-7745
            </a>
            <a className="btn btn-primary header-book-btn" href="#booking">
              Book Appointment
            </a>
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? 'is-open' : ''}`} id="mobile-menu">
          <nav className="mobile-nav" aria-label="Mobile">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>
              Services
            </a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>
              Reviews
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </a>
          </nav>
          <a className="mobile-phone" href="tel:+16194827745">
            Call Now: (619) 482-7745
          </a>
          <a
            className="btn btn-primary mobile-book-btn"
            href="#booking"
            onClick={() => setMobileMenuOpen(false)}
          >
            Book Appointment
          </a>
        </div>
      </header>

      <main>
        <section
          id="hero"
          className="hero-section"
          style={{ backgroundImage: `url(${heroBackgroundImage})` }}
        >
          <div className="container hero-shell">
            <div className="hero-content">
              <p className="hero-overline">San Diego's Trusted Family & Cosmetic Dentist</p>
              <h1>Modern Dentistry. Personal Care. Beautiful Smiles.</h1>
              <p className="body-large">
                At Harborview Dental Care, Dr. Michael Harrington and his team provide
                advanced, comfortable dental treatments tailored to your family's needs.
              </p>
              <div className="hero-buttons">
                <a className="btn btn-primary hero-btn" href="#booking">
                  Book an Appointment
                </a>
                <a className="btn btn-secondary hero-btn" href="tel:+16194827745">
                  Call (619) 482-7745
                </a>
              </div>
              <ul className="hero-trust-line" aria-label="Trust indicators">
                <li>
                  <span className="check-icon">✔</span>
                  15+ Years Serving San Diego
                </li>
                <li>
                  <span className="check-icon">✔</span>
                  500+ 5-Star Patient Reviews
                </li>
                <li>
                  <span className="check-icon">✔</span>
                  Same-Week Appointments Available
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-light" id="about">
          <div className="container section-stack">
            <div className="grid-layout about-grid">
              <div className="col-6">
                <div className="about-image-wrap">
                  <img src={doctorImage} alt="Dr. Michael Harrington, DDS at Harborview Dental Care" />
                </div>
              </div>
              <div className="col-6 about-copy">
                <h2 className="heading-accent">Meet Dr. Michael Harrington, DDS</h2>
                <p className="body-large">
                  With over 15 years of clinical experience, Dr. Harrington is known for combining
                  advanced dental technology with a calm, patient-first approach.
                </p>
                <p>
                  Harborview Dental Care serves San Diego families and professionals with preventive,
                  restorative, and cosmetic dentistry focused on long-term oral health and confident smiles.
                </p>
                <div className="about-badges" aria-label="Doctor credentials">
                  <span>DDS - 15+ Years Experience</span>
                  <span>Family & Cosmetic Dentistry</span>
                  <span>Digital Imaging & Modern Treatment Planning</span>
                </div>
              </div>
            </div>
            <div className="centered-cta">
              <a className="btn btn-primary" href="#booking">
                Book an Appointment
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container section-stack">
            <h2 className="centered heading-accent">Dental Services at Harborview</h2>
            <div className="grid-layout card-grid">
              {clinicServices.map((service) => (
                <article className="service-card col-4" key={service.title}>
                  <p className="service-icon" aria-hidden="true">
                    {service.icon}
                  </p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#booking">Learn More</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-light" id="results">
          <div className="container section-stack">
            <h2 className="centered heading-accent">Before & After Patient Results</h2>
            <div className="grid-layout transformation-grid">
              {beforeAfterCases.map((item) => (
                <article className="result-card col-6" key={item.title}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <h3>{item.title}</h3>
                  <p>{item.quote}</p>
                </article>
              ))}
            </div>
            <div className="centered-cta">
              <a className="btn btn-primary" href="#booking">
                Book an Appointment
              </a>
            </div>
          </div>
        </section>

        <section className="section section-dark" id="reviews">
          <div className="container section-stack">
            <h2 className="centered section-dark-heading heading-accent">What Our Patients Say</h2>
            <div className="grid-layout testimonial-grid">
              {patientReviews.map((item) => (
                <article className="testimonial-card col-4" key={item.name}>
                  <div className="testimonial-profile">
                    <img src={item.headshot} alt={`${item.name} patient headshot`} loading="lazy" />
                    <div>
                      <p className="testimonial-name">{item.name}</p>
                      <p className="testimonial-location">{item.location}</p>
                    </div>
                  </div>
                  <p className="stars" aria-label="5 star rating">
                    ★★★★★
                  </p>
                  <p className="testimonial-quote">"{item.quote}"</p>
                </article>
              ))}
            </div>
            <div className="metrics-row" aria-label="patient review metrics">
              <p>500+ Verified 5-Star Reviews</p>
              <p>Trusted by Families Across San Diego</p>
              <p>Same-Week Appointments Available</p>
            </div>
          </div>
        </section>

        <section className="section section-light" id="booking">
          <div className="container section-stack centered-block">
            <div className="booking-card" id="booking-form">
              <h2 className="centered">Schedule Your Visit Today</h2>
              <p className="centered">We'll contact you within 24 hours.</p>
              <form className="booking-form" action="#" method="post">
                <label>
                  Full Name
                  <input type="text" name="fullName" autoComplete="name" required />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  Preferred Date
                  <input type="date" name="preferredDate" required />
                </label>
                <button className="btn btn-primary" type="submit">
                  Confirm Appointment
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="section" id="location">
          <div className="container grid-layout location-grid">
            <div className="col-7 map-placeholder">
              <iframe
                title="Harborview Dental Care Location on Google Maps"
                src="https://www.google.com/maps?q=1450+Harbor+Blvd+Suite+210+San+Diego+CA+92101&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="col-5 location-card">
              <h3>Visit Harborview Dental Care</h3>
              <p>1450 Harbor Blvd, Suite 210</p>
              <p>San Diego, California 92101</p>
              <p className="location-hours">Mon-Fri: 8:00 AM - 6:00 PM</p>
              <p className="location-hours">Saturday: 9:00 AM - 2:00 PM</p>
              <p className="location-hours">Sunday: Emergency Only</p>
              <a className="location-phone" href="tel:+16194827745">
                (619) 482-7745
              </a>
              <p className="footer-emergency">Emergency Care Available 24/7</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <p className="footer-logo">Harborview Dental Care</p>
            <p>Family & Cosmetic Dentistry in San Diego, California.</p>
            <a className="footer-phone" href="tel:+16194827745">
              (619) 482-7745
            </a>
            <p className="footer-emergency">24/7 Emergency Dental Care Available</p>
          </div>

          <div className="footer-col">
            <p className="footer-title">Quick Links</p>
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
          </div>

          <div className="footer-col">
            <p className="footer-title">Visit Us</p>
            <p>Harborview Dental Care</p>
            <p>1450 Harbor Blvd, Suite 210</p>
            <p>San Diego, CA 92101</p>
          </div>

          <div className="footer-col">
            <p className="footer-title">Clinic Hours</p>
            <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
            <p>Saturday: 9:00 AM - 2:00 PM</p>
            <p>Sunday: Emergency Only</p>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Harborview Dental Care. All rights reserved.</p>
        </div>
      </footer>

      <div className="mobile-sticky-cta" role="complementary" aria-label="mobile call to action">
        <a className="btn btn-primary" href="tel:+16194827745">
          Call Now: (619) 482-7745
        </a>
      </div>
    </>
  )
}

export default App
