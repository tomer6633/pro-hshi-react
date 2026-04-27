import { business } from '../data/BusinessData'
export default function Navbar() {
  return (
    <nav style={{ background: '#2c2c54' }}>
      <a href="/pro-hshi-react/" className="nav-logo">Pro <span style={{ color: '#e84545' }}>HSHI</span></a>
      <a href={`tel:${business.phone}`} className="nav-cta" style={{ background: '#e84545' }}>{business.phoneDisplay}</a>
    </nav>
  )
}
