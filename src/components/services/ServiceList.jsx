import ServiceCard from './ServiceCard.jsx'

function ServiceList({ services, selectedIds = [], onToggle }) {
  return (
    <ul className="service-list">
      {services.map((s) => (
        <ServiceCard key={s.id} service={s} selected={selectedIds.includes(s.id)} onToggle={onToggle} />
      ))}
    </ul>
  )
}

export default ServiceList
