import { business } from '../data/BusinessData'
export default function TapToCall() {
  return (
    <div className="tap-to-call" style={{ background: '#e84545' }}>
      <a href={`tel:${business.phone}`}>📞 Tap to Call — Free Estimate</a>
    </div>
  )
}
