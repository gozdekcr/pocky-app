import { useEffect, useId, useState } from 'react'

// The glass jar, in SVG units (120 × 150): a short neck, round shoulders,
// straight sides, a flat bottom. Like the jar in docs/design/reference-home.png.
const JAR_PATH = 'M38 30V36Q16 42 16 64V128Q16 144 32 144H88Q104 144 104 128V64Q104 42 82 36V30Z'
const BODY_TOP = 30 // where the jar body starts (the neck)
const BODY_BOTTOM = 144
const BODY_HEIGHT = BODY_BOTTOM - BODY_TOP

// The water: a soft wave along the top (2 units up and down around y = 0),
// and a solid block under it, taller than the whole jar body.
const WATER_PATH = 'M0 0Q7.5 -4 15 0T30 0T45 0T60 0T75 0T90 0T105 0T120 0V130H0Z'
const WAVE = 2

// Where the middle of the wave sits for "filled" (0–1).
function waterLevel(filled) {
  // Empty: the whole wave is below the bottom of the jar
  if (filled <= 0) return BODY_BOTTOM + WAVE + 1
  // Full: the low points of the wave are above the neck, so there is no gap
  if (filled >= 1) return BODY_TOP - WAVE - 1
  return BODY_BOTTOM - filled * BODY_HEIGHT
}

// The drawing. "filled" is 0–1. The water is pushed down by the empty part,
// and the jar shape cuts off everything outside it, so it looks like it fills up.
// Colors are CSS variables (index.css), so the jar follows light / dark mode.
// Hidden from screen readers: the same numbers are written as text next to it.
function JarDrawing({ filled }) {
  // useId gives something like ":r1:"; only letters and numbers are safe in url(#...).
  const clipId = `jar-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  // Starts empty and moves to "filled" one frame later, so the water rises
  // when the page loads; later changes (money added) rise the same way.
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(filled))
    return () => cancelAnimationFrame(frame)
  }, [filled])

  return (
    <svg className="jar" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <path d={JAR_PATH} />
        </clipPath>
      </defs>

      {/* light blue glass */}
      <path d={JAR_PATH} style={{ fill: 'var(--jar-glass)' }} />

      {/* the water, cut to the jar shape */}
      <g clipPath={`url(#${clipId})`}>
        <path
          className="jar-water"
          d={WATER_PATH}
          style={{ fill: 'var(--jar-fill)', transform: `translateY(${waterLevel(shown)}px)` }}
        />
      </g>

      {/* shine on the glass, then the glass outline */}
      <path d="M26 70V120" style={{ stroke: 'var(--jar-shine)' }} strokeWidth="4" strokeLinecap="round" />
      <path d={JAR_PATH} fill="none" style={{ stroke: 'var(--jar-edge)' }} strokeWidth="3" strokeLinejoin="round" />

      {/* lid with a lighter band */}
      <rect x="32" y="4" width="56" height="18" rx="5" style={{ fill: 'var(--jar-lid)' }} />
      <rect x="30" y="20" width="60" height="9" rx="3" style={{ fill: 'var(--jar-lid-band)' }} />

      {/* ribbon around the neck, a bow, and a little tag on a string */}
      <path d="M38 33H82" style={{ stroke: 'var(--jar-ribbon)' }} strokeWidth="4" strokeLinecap="round" />
      <path
        d="M80 33Q70 22 76 20Q82 20 80 33Q90 22 95 26Q98 32 80 33M80 33L74 46M80 33L88 45"
        fill="none"
        style={{ stroke: 'var(--jar-ribbon)' }}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M88 45Q92 52 92 58" fill="none" style={{ stroke: 'var(--jar-edge)' }} strokeWidth="1.5" />
      <g transform="rotate(-12 100 70)">
        <rect
          x="84"
          y="56"
          width="30"
          height="24"
          rx="4"
          style={{ fill: 'var(--jar-tag)', stroke: 'var(--jar-edge)' }}
          strokeWidth="1.5"
        />
        <circle cx="91" cy="62" r="2" style={{ fill: 'var(--jar-edge)' }} />
      </g>
    </svg>
  )
}

export default JarDrawing
