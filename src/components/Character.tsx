import { useEffect, useRef } from 'react'
import { useLang } from '../i18n'
import { useSettings } from '../settings'
import base from '../assets/character/base.webp'
import head from '../assets/character/head.webp'
import fingerA from '../assets/character/finger-a.webp'
import fingerB from '../assets/character/finger-b.webp'
// Two poses of one hand and the sunglasses, from Fluent Emoji by Microsoft (MIT, see public/third-party-licenses.txt)
import handUp from '../assets/character/hand-up.webp'
import handFront from '../assets/character/hand-front.webp'
import sunglasses from '../assets/character/sunglasses.webp'
import styles from './Character.module.css'

// Every layer shares one 592×450 canvas
const layer = (href: string, className?: string) => (
  <image href={href} width="592" height="450" className={className} />
)

// Where the finger meets the glass, and when; Character.module.css follows the same timeline
const FINGERTIP = { x: 308 / 592, y: 121 / 450 }
const LENGTH = 4400
const TOUCH = 1150

export default function Character({ className }: { className?: string }) {
  const { picked, change, applyPicked } = useSettings()
  const { t } = useLang()
  const { count: changes, kind, clickedAt } = change
  const light = picked.theme === 'light'
  const wrap = useRef<HTMLDivElement>(null)
  const apply = useRef(applyPicked)
  apply.current = applyPicked
  const clicked = useRef(clickedAt)
  clicked.current = clickedAt

  useEffect(() => {
    const el = wrap.current
    if (!changes || !el) return

    const fingertip = () => {
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width * FINGERTIP.x, y: r.top + r.height * FINGERTIP.y, shown: r.width > 0 }
    }
    const tip = fingertip()
    const onScreen = tip.shown && tip.y > 0 && tip.y < innerHeight
    if (!onScreen || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Nobody can see him tap: change right away, from the button
      const id = setTimeout(() => apply.current(clicked.current))
      return () => clearTimeout(id)
    }

    const clock = el.animate([], { duration: LENGTH })
    let raf = 0
    const waitForTouch = () => {
      if (Number(clock.currentTime ?? LENGTH) >= TOUCH) apply.current(fingertip())
      else raf = requestAnimationFrame(waitForTouch)
    }
    raf = requestAnimationFrame(waitForTouch)
    return () => {
      cancelAnimationFrame(raf)
      clock.cancel()
    }
  }, [changes])

  const glassesMove = changes > 0 && kind === 'theme' ? (light ? styles.putOn : styles.takeOff) : ''
  const thought = kind === 'lang' ? 'There we go!' : light ? "Whoa, that's bright!" : 'Ahh, easy on the eyes.'

  return (
    // A new key on every pick restarts the animation
    <div ref={wrap} key={changes} className={`${styles.wrap} ${changes > 0 ? styles.playing : ''} ${glassesMove}`}>
      <svg viewBox="0 0 592 450" className={`${styles.scene} ${className ?? ''}`} role="img" aria-label="Developer">
        <defs>
          <clipPath id="behindLaptop">
            <path d="M200 0H400V175H315.6L314.6 167Q313.8 161.4 308 161.4H200Z" />
          </clipPath>
          <linearGradient id="cuff" x1="0" x2="1">
            <stop offset="0" stopColor="#1c2536" />
            <stop offset="0.35" stopColor="#33405a" />
            <stop offset="1" stopColor="#151c2a" />
          </linearGradient>
        </defs>
        {layer(base)}
        {layer(fingerA, styles.fingerA)}
        {layer(fingerB, styles.fingerB)}
        {changes > 0 && (
          <g clipPath="url(#behindLaptop)">
            <g className={styles.raise}>
              <rect x="280.5" y="150" width="25" height="40" rx="8" fill="url(#cuff)" />
              <image href={handUp} x="264" y="98" width="60" height="60" className={styles.up} />
              <image href={handFront} x="270" y="105" width="50" height="50" className={styles.front} />
            </g>
          </g>
        )}
        <g className={styles.head}>
          {layer(head)}
          <g className={styles.eyelids}>
            <ellipse cx="339.6" cy="89.2" rx="2.9" ry="3.7" />
            <ellipse cx="351.7" cy="89.2" rx="3.3" ry="3.9" />
          </g>
          <g className={`${styles.glasses} ${light ? styles.on : ''}`}>
            <g transform="rotate(-3 346 89)">
              <path d="M357 86.6Q370 84.6 381 84.8" stroke="#4b3a86" strokeWidth="2" strokeLinecap="round" fill="none" />
              <image href={sunglasses} x="329.3" y="73.3" width="33" height="33" />
            </g>
          </g>
        </g>
      </svg>

      {changes > 0 && (
        <>
          <span className={styles.ripple} aria-hidden="true"><i /><i /><i /></span>
          <p className={styles.bubble} role="status">
            {t(thought)}
          </p>
        </>
      )}
    </div>
  )
}
