import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = business.services.find(s => s.id === id)
  if (!service) return <><Navbar /><div style={{ padding: '80px 20px', textAlign: 'center' }}><h2>Service not found</h2><Link to="/" style={{ color: '#e84545' }}>← Back</Link></div></>
  return (
    <>
      <Navbar />
      <div className="detail-hero" style={{ background: '#2c2c54' }}>
        <h1>{service.title}</h1><p>{service.description}</p>
      </div>
      <div className="detail-content">
        <Link to="/" className="back-btn" style={{ color: '#e84545' }}>← Back to Services</Link>
        <img src={service.image} alt={service.title} />
        <h2 style={{ color: '#2c2c54' }}>What's Included</h2>
        <ul>{service.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
        <div className="cta-block" style={{ background: '#f0eff8' }}>
          <h3 style={{ color: '#2c2c54' }}>Ready to Start?</h3>
          <p>Call or text for a free, no-pressure estimate.</p>
          <a href={`tel:${business.phone}`} className="btn-primary" style={{ background: '#e84545' }}>{business.phoneDisplay}</a>
        </div>
      </div>
      <TapToCall />
    </>
  )
}
