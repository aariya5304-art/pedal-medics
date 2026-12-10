// Original line illustration used when a photograph is not available.
function BikeArt({ icon: Icon, label }) {
  return (
    <svg className="bike-art" viewBox="0 0 320 240" role="img" aria-label={label}>
      <circle cx="160" cy="116" r="100" className="art-halo" />
      <path d="M30 196H290" className="art-ground" />
      <g className="art-frame">
        <circle cx="86" cy="150" r="44" />
        <circle cx="234" cy="150" r="44" />
        <path d="M86 150L128 90H204L160 150ZM128 90L160 150M204 90L234 150M128 90L120 70M104 70H138M204 90L196 62H218" />
      </g>
      <circle cx="160" cy="150" r="12" className="art-accent" />
      {Icon && <g><circle cx="270" cy="48" r="30" className="art-accent" /><Icon x="252" y="30" width="36" height="36" color="#fff" /></g>}
    </svg>
  )
}

export default BikeArt
