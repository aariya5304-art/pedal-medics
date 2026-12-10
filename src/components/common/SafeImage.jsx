import { useState } from 'react'
import BikeArt from './BikeArt.jsx'

// The illustration stays visible until the photograph has actually loaded.
function SafeImage({ src, alt, icon, className = '' }) {
  const [status, setStatus] = useState('loading')
  return (
    <div className={`media ${className}`}>
      {status !== 'loaded' && <BikeArt icon={icon} label={`Illustration: ${alt}`} />}
      {status !== 'failed' && (
        <img src={src} alt={alt} className={status === 'loaded' ? undefined : 'is-pending'}
          onLoad={() => setStatus('loaded')} onError={() => setStatus('failed')} />
      )}
    </div>
  )
}

export default SafeImage
