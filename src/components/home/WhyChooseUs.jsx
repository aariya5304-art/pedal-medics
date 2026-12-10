import { IndianRupee, ShieldCheck, Wrench } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'

const reasons = [
  { icon: IndianRupee, title: 'Prices up front', text: 'Every service lists its price before you book.' },
  { icon: Wrench, title: 'Focused repairs', text: 'Choose only the work your bicycle needs.' },
  { icon: ShieldCheck, title: 'Safety checks', text: 'Brake and puncture jobs include testing or inspection.' },
]

function WhyChooseUs() {
  return (
    <section className="why">
      <div className="container section">
        <SectionTitle title="Why choose us" />
        <ul className="why-grid">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default WhyChooseUs
