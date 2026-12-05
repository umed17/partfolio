import { useEffect, useState } from 'react'
import './PhoneMockup.css'

function PhoneMockup({
  shots = [],
  folder = 'hero',
  intervalMs = 4500,
  size = 'hero',
  shotFit = 'contain',
  screenTone = 'cream',
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (shots.length < 2) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduceMotion) return

    const timer = setInterval(
      () => setIndex((current) => (current + 1) % shots.length),
      intervalMs,
    )
    return () => clearInterval(timer)
  }, [shots.length, intervalMs])

  if (shots.length === 0) return null

  const screenClass = [
    'phone-screen',
    'phone-screen--shots',
    `phone-screen--tone-${screenTone}`,
    `phone-screen--fit-${shotFit}`,
  ].join(' ')

  return (
    <div className={`phone-frame phone-frame--${size}`}>
      <div className="phone-notch" aria-hidden="true" />
      <div className={screenClass}>
        {shots.map((shot, shotIndex) => (
          <img
            key={shot.file}
            src={`/images/${folder}/${shot.file}`}
            alt={shot.alt ?? ''}
            className={`phone-shot ${shotIndex === index ? 'is-active' : ''}`}
            width={390}
            height={844}
            loading={shotIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        ))}
        {shots.length > 1 ? (
          <div className="phone-dots" aria-hidden="true">
            {shots.map((shot, dotIndex) => (
              <span
                key={shot.file}
                className={dotIndex === index ? 'is-active' : ''}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default PhoneMockup