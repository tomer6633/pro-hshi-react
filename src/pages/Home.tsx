import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    if (heroRef.current) heroRef.current.style.backgroundImage = `url('${business.heroImage}')`
    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { (e.target as HTMLElement).style.opacity = '1'; (e.target as HTMLElement).style.transform = 'translateY(0)' }
    }), { threshold: 0.1 })
    cardsRef.current.forEach(el => { if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(28px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; obs.observe(el) } })
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <div className="hero" ref={heroRef}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(135deg, rgba(44,44,84,0.90) 0%, rgba(44,44,84,0.55) 100%)' }} />
        <div className="hero-content">
          <div className="hero-badge" style={{ background: '#e84545' }}>5.0 Stars · 16 Google Reviews</div>
          <h1>Sarnia-Lambton's <span style={{ color: '#e84545' }}>Renovation</span> Experts</h1>
          <p>Basement, bathroom, kitchen, and everyday repairs — done affordably and done right.</p>
          <div className="hero-buttons">
            <a href={`tel:${business.phone}`} className="btn-primary" style={{ background: '#e84545' }}>{business.phoneDisplay}</a>
            <a href="#services" className="btn-outline">Our Services</a>
          </div>
        </div>
      </div>

      <div className="stats-bar" style={{ background: '#e84545' }}>
        <div className="stat-item"><div className="stat-number">{business.rating}★</div><div className="stat-label">Google Rating</div></div>
        <div className="stat-item"><div className="stat-number">{business.reviewCount}</div><div className="stat-label">5-Star Reviews</div></div>
        <div className="stat-item"><div className="stat-number">Free</div><div className="stat-label">Estimates</div></div>
        <div className="stat-item"><div className="stat-number">Local</div><div className="stat-label">Sarnia-Lambton</div></div>
      </div>

      <section id="services" className="section">
        <div className="container">
          <div className="section-header">
            <h2 style={{ color: '#2c2c54' }}>Home Renovation Services</h2>
            <p>From basement builds to bathroom overhauls — Pro HSHI delivers quality renovations at prices that make sense.</p>
          </div>
          <div className="services-grid">
            {business.services.map((s, i) => (
              <Link key={s.id} to={`/service/${s.id}`} className="service-card" ref={el => { cardsRef.current[i] = el }}>
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="service-card-body">
                  <h3 style={{ color: '#2c2c54' }}>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="service-card-arrow" style={{ color: '#e84545' }}>See Details →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="review-section" style={{ background: '#2c2c54' }}>
        <div className="review-stars">★★★★★</div>
        <div className="review-text">"{business.recentReview}"</div>
        <div className="review-author">— {business.reviewerName}</div>
        <div className="review-rating" style={{ color: '#e84545' }}>{business.rating} Stars · {business.reviewCount} Google Reviews</div>
      </div>

      <section className="section section-alt" style={{ background: '#f0eff8' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" alt="Pro HSHI Team" />
            </div>
            <div className="about-content">
              <h2 style={{ color: '#2c2c54' }}>Affordable. Expert. Local.</h2>
              <p>Pro Handyman Services & Home Improvements has built a reputation in Sarnia-Lambton for delivering renovation quality you'd expect from a bigger firm — at prices that don't require a second mortgage.</p>
              <p>Every project gets the same attention to detail, regardless of size.</p>
              <ul className="trust-list">
                <li>5.0 stars across all 16 Google reviews</li>
                <li>Basement, kitchen & bathroom specialists</li>
                <li>Free estimates — no obligation</li>
                <li>Expert work at affordable prices</li>
                <li>Serving Sarnia & Lambton County</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-section" style={{ background: '#2c2c54' }}>
        <div className="container">
          <h2>Get Your Free Estimate</h2>
          <p>Call or text today — Rohit responds fast and gives you a straight, fair quote.</p>
          <a href={`tel:${business.phone}`} className="contact-phone" style={{ background: '#e84545' }}>{business.phoneDisplay}</a>
          <div className="contact-sub">Sarnia-Lambton · Affordable renovations done right</div>
        </div>
      </div>

      <footer style={{ background: '#111', color: '#aaa', padding: '32px 20px', textAlign: 'center', fontSize: '0.85rem' }}>
        <p>{business.name} · {business.city} · <a href={`tel:${business.phone}`} style={{ color: '#e84545' }}>{business.phoneDisplay}</a></p>
        <p style={{ marginTop: 8 }}>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </footer>
      <TapToCall />
    </>
  )
}
