/**
 * Cascade Workshop design reminder: Pacific Northwest modernism uses generous
 * editorial whitespace, weathered material contrast, and copper as a scarce CTA signal.
 */
import { FormEvent, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import LogoMark from "@/components/LogoMark";
import {
  business,
  footerLinks,
  navigation,
  projectImages,
  services,
  valuePoints,
} from "@/data/site";

function ArrowLink({ children }: { children: React.ReactNode }) {
  return (
    <span className="arrow-link">
      {children} <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </span>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div id="home" className="site-shell">
      <div className="concept-banner">
        <span>UNOFFICIAL WEBSITE REDESIGN CONCEPT</span>
        <span className="concept-copy">Created as a private demonstration for Reasonable Roofing LLC</span>
      </div>

      <header className="site-header">
        <div className="container header-content">
          <LogoMark concept />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href={business.phoneHref} className="header-phone" aria-label={`Call ${business.phone}`}>
              <Phone size={15} aria-hidden="true" />
              <span>{business.phone}</span>
            </a>
            <a href="#estimate" className="button button-copper button-small">
              Get a Free Estimate <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            className="menu-button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={24} />}
          </button>
        </div>
        <div id="mobile-menu" className={`mobile-menu ${mobileMenuOpen ? "is-open" : ""}`}>
          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <a key={item.label} href={item.href} onClick={closeMenu} style={{ transitionDelay: `${index * 30}ms` }}>
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <a href={business.phoneHref} className="mobile-call" onClick={closeMenu}>
            <Phone size={17} /> Call {business.phone}
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-media" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="container hero-content">
            <p className="eyebrow eyebrow-light"><span /> LOCAL ROOFING PROFESSIONALS · KELSO, WA</p>
            <h1 id="hero-heading">Quality Roofing.<br /><em>Fair Prices.</em> No<br />Cutting Corners.</h1>
            <p className="hero-copy">
              Professional roofing services for homeowners throughout Kelso, Longview, and surrounding Southwest Washington communities.
            </p>
            <div className="hero-actions">
              <a href="#estimate" className="button button-copper">
                Get a Free Estimate <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a href={business.phoneHref} className="button button-ghost-light">
                <Phone size={16} aria-hidden="true" /> Call Now
              </a>
            </div>
          </div>
          <div className="hero-trust-wrap">
            <div className="container hero-trust">
              {[
                "Local Roofing Company",
                "Free Estimates",
                "Residential Roofing",
                "Kelso & Longview Area",
              ].map((item) => (
                <span key={item}><Check size={15} aria-hidden="true" /> {item}</span>
              ))}
            </div>
          </div>
          <a href="#values" className="hero-scroll" aria-label="Scroll to learn more">
            <span>SCROLL TO EXPLORE</span><ChevronDown size={16} aria-hidden="true" />
          </a>
        </section>

        <section id="values" className="values-section section-padding">
          <div className="container">
            <div className="split-section-header">
              <div>
                <p className="eyebrow"><span /> 01 / THE REASONABLE WAY</p>
                <h2>Roofing You Can<br /><em>Feel Good About.</em></h2>
              </div>
              <p className="section-lede">
                A clear, careful approach to protecting the place you call home—without the sales pressure.
              </p>
            </div>
            <div className="value-grid">
              {valuePoints.map((item) => (
                <article key={item.number} className="value-card">
                  <span className="card-number">{item.number}</span>
                  <div className="value-icon"><ShieldCheck size={22} strokeWidth={1.7} aria-hidden="true" /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="copper-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="services-section section-padding">
          <div className="container">
            <div className="section-intro section-intro-dark">
              <p className="eyebrow eyebrow-light"><span /> 02 / HOW WE CAN HELP</p>
              <h2>Roofing Services -<br />Professional Roofing <em>For Every Situation.</em></h2>
              <p>From an urgent repair to an overdue replacement, start with a conversation about what your roof needs.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <a href="#estimate" className="service-card" key={service.id}>
                  <img src={service.image} alt="" />
                  <span className="service-shade" />
                  <div className="service-card-top"><span>{service.id}</span><ArrowDownRight size={19} /></div>
                  <div className="service-card-body">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <ArrowLink>Learn More</ArrowLink>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="weather-section">
          <div className="weather-image" role="img" aria-label="Rain-slick Pacific Northwest home with a clean roof" />
          <div className="weather-content">
            <p className="eyebrow"><span /> 03 / BUILT FOR THIS CLIMATE</p>
            <h2>Roofing Made for<br />the <em>Pacific Northwest.</em></h2>
            <p>
              Heavy rain, wind, moisture, moss, and changing seasons give Southwest Washington roofs a very specific job to do. A clear look at the details can help homeowners plan with confidence.
            </p>
            <a href="#estimate" className="button button-ink">
              Get a Free Estimate <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <div className="weather-notes" aria-label="Weather considerations">
              <span>RAIN</span><span>WIND</span><span>MOISTURE</span><span>MOSS</span>
            </div>
            <div className="service-area-card">
              <span>PROUDLY SERVING SOUTHWEST WASHINGTON</span>
              <strong>Kelso <i>•</i> Longview <i>•</i> Surrounding Communities</strong>
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section section-padding">
          <div className="container">
            <div className="projects-topline">
              <div>
                <p className="eyebrow"><span /> 04 / PROJECT GALLERY</p>
                <h2>A Closer Look at<br />our <em>Work.</em></h2>
              </div>
              <p>Rooflines, material detail, careful work, and finished homes—shown here as a glimpse of the standard this website can communicate.</p>
            </div>
            <div className="project-grid">
              {projectImages.map((project) => (
                <figure key={project.src} className={`project-tile ${project.className}`}>
                  <img src={project.src} alt={project.alt} />
                  <figcaption><span>CONCEPT IMAGE</span><strong>{project.label}</strong></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="reviews-section">
          <div className="container reviews-layout">
            <div className="reviews-intro">
              <p className="eyebrow eyebrow-light"><span /> 05 / CUSTOMER REVIEWS</p>
              <h2>Confidence Before<br />the <em>First Call.</em></h2>
              <p>A dedicated space for real customer feedback gives homeowners another clear reason to feel confident before they request an estimate.</p>
            </div>
            <div className="review-showcase" aria-label="Proposed verified review presentation">
              <div className="review-showcase-top"><span>YOUR CUSTOMER REVIEWS, FRONT AND CENTER</span><span>TRUST / REPUTATION / LOCAL SERVICE</span></div>
              <div className="review-showcase-main">
                <div className="review-stars" aria-label="Proposed five-star review treatment">
                  {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} strokeWidth={1.5} aria-hidden="true" />)}
                </div>
                <p>Verified customer feedback can be featured here to build trust with homeowners before they request an estimate.</p>
              </div>
              <div className="review-showcase-bottom">
                <span>PROPOSED VERIFIED REVIEW DISPLAY</span>
                <span className="review-proof-lines" aria-hidden="true"><i /><i /><i /></span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-section section-padding">
          <div className="container about-grid">
            <div className="about-photo-wrap">
              <img src="/images/on-the-roofline.jpg" alt="Professional roofing crew working on a residential roof" />
              <span className="photo-label">ON THE ROOFLINE<br />IN SOUTHWEST WA</span>
            </div>
            <div className="about-content">
              <p className="eyebrow"><span /> 06 / LOCAL COMPANY, LOCAL CONTEXT</p>
              <h2>Local Roofing.<br /><em>Personal Service.</em></h2>
              <p>
                When you hire a local roofer, you want straightforward communication and a team that understands the roofing challenges Southwest Washington homeowners face. Reasonable Roofing serves homeowners throughout the Kelso and Longview area with roofing solutions focused on protecting their homes.
              </p>
              <a href="#estimate" className="button button-outline">
                Get a Free Estimate <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="estimate" className="estimate-section section-padding">
          <div className="container estimate-layout">
            <div className="estimate-intro">
              <p className="eyebrow"><span /> 07 / LET’S TALK ABOUT IT</p>
              <h2>Ready for a Reasonable<br /><em>Roofing Estimate?</em></h2>
              <p>Explain your situation, and take the first step toward a free roofing estimate.</p>
              <a className="estimate-phone" href={business.phoneHref}><Phone size={18} /> {business.phone}</a>
              <p className="estimate-area">Serving {business.serviceArea}</p>
            </div>
            <div className="estimate-form-shell">
              {isSubmitted ? (
                <div className="form-success" role="status">
                  <span className="success-icon"><Check size={26} /></span>
                  <p className="eyebrow"><span /> DEMO REQUEST RECEIVED</p>
                  <h3>Demo request received.</h3>
                  <p>In the finished website, this would be delivered directly to Reasonable Roofing.</p>
                  <button type="button" className="text-button" onClick={() => setIsSubmitted(false)}>Submit another demo request <ArrowRight size={15} /></button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-header"><span>REQUEST A FREE ESTIMATE</span><span>* Required</span></div>
                  <div className="form-grid">
                    <label>Name *<input required name="name" autoComplete="name" /></label>
                    <label>Phone *<input required type="tel" name="phone" autoComplete="tel" /></label>
                    <label>Email *<input required type="email" name="email" autoComplete="email" /></label>
                    <label>City<input name="city" autoComplete="address-level2" /></label>
                    <label className="form-full">Service Needed
                      <select name="service" defaultValue="">
                        <option value="" disabled>Select a service</option>
                        {services.map((service) => <option key={service.id} value={service.name}>{service.name}</option>)}
                        <option value="Other">Other / Not Sure Yet</option>
                      </select>
                    </label>
                    <label className="form-full">Tell us about your roof / project
                      <textarea name="message" rows={4} />
                    </label>
                  </div>
                  <button type="submit" className="button button-copper button-form">Request My Free Estimate <ArrowDownRight size={18} /></button>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-cta-inner">
            <div>
              <p className="eyebrow eyebrow-light"><span /> A CLEAR NEXT STEP</p>
              <h2>Start With a Free -<br />Reasonable  <em>  Estimate.</em></h2>
            </div>
            <div className="final-actions">
              <a href="#estimate" className="button button-copper">Get a Free Estimate <ArrowDownRight size={17} /></a>
              <a href={business.phoneHref} className="button button-ghost-light"><Phone size={16} /> Call Now</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <LogoMark light concept />
            <p>Residential roofing, repairs, roof cleaning, and moss removal for homeowners throughout Southwest Washington.</p>
            <a href={business.phoneHref}>{business.phone}</a>
          </div>
          <div>
            <p className="footer-label">SERVICES</p>
            <ul>{footerLinks.slice(0, 4).map((link) => <li key={link}><a href="#services">{link}</a></li>)}</ul>
          </div>
          <div>
            <p className="footer-label">EXPLORE</p>
            <ul>{footerLinks.slice(4).map((link) => <li key={link}><a href={link === "About" ? "#about" : "#estimate"}>{link}</a></li>)}</ul>
          </div>
          <div>
            <p className="footer-label">SERVICE AREA</p>
            <p className="footer-area">Kelso<br />Longview<br />Southwest Washington</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <span>Unofficial redesign concept — not the official Reasonable Roofing website.</span>
        </div>
      </footer>

      <div className="mobile-cta" aria-label="Quick contact actions">
        <a href={business.phoneHref}><Phone size={17} /> Call Now</a>
        <a href="#estimate">Get a Free Estimate <ArrowDownRight size={16} /></a>
      </div>
    </div>
  );
}
