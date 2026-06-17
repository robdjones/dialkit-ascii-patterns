import { useEffect, useMemo, useRef, useState } from 'react'
import { DialRoot, useDialKit } from 'dialkit'
import 'dialkit/styles.css'
import { generatePattern, type PatternType } from './patterns'
import './App.css'

function AsciiPatternGenerator() {
  const [tick, setTick] = useState(0)
  const [seedOffset, setSeedOffset] = useState(0)
  const asciiRef = useRef('')

  const p = useDialKit(
    'Pattern',
    {
      type: {
        type: 'select',
        options: [
          { value: 'waves', label: 'Waves' },
          { value: 'checker', label: 'Checker' },
          { value: 'spiral', label: 'Spiral' },
          { value: 'rings', label: 'Rings' },
          { value: 'diamonds', label: 'Diamonds' },
          { value: 'noise', label: 'Noise' },
          { value: 'plasma', label: 'Plasma' },
          { value: 'cross', label: 'Cross Hatch' },
        ],
        default: 'plasma',
      },
      width: [72, 16, 120],
      height: [28, 8, 48],
      density: [4, 1, 16],
      frequency: [1.2, 0.1, 5],
      amplitude: [1, 0.1, 2],
      phase: [0, 0, 6.28],
      seed: [42, 1, 999],
      invert: false,
      animate: true,
      speed: [0.6, 0.05, 3],
      fillChar: '#',
      emptyChar: ' ',
      palette: ' .:-=+*#%@',
      appearance: {
        fgColor: '#39ff14',
        bgColor: '#0a0a0f',
        fontSize: [12, 8, 24],
        glow: [0.35, 0, 1],
      },
      copyAscii: { type: 'action', label: 'Copy to Clipboard' },
      randomize: { type: 'action', label: 'Randomize Seed' },
    },
    {
      onAction: (path) => {
        if (path === 'copyAscii') {
          void navigator.clipboard.writeText(asciiRef.current)
        }
        if (path === 'randomize') {
          setSeedOffset(Math.floor(Math.random() * 10000))
        }
      },
    },
  )

  const effectiveSeed = p.seed + seedOffset
  const animatedPhase = p.animate ? p.phase + tick * p.speed * 0.08 : p.phase

  const ascii = useMemo(
    () =>
      generatePattern({
        type: p.type as PatternType,
        width: p.width,
        height: p.height,
        density: p.density,
        frequency: p.frequency,
        amplitude: p.amplitude,
        phase: animatedPhase,
        seed: effectiveSeed,
        invert: p.invert,
        fillChar: p.fillChar.slice(0, 1) || '#',
        emptyChar: p.emptyChar.slice(0, 1) || ' ',
        palette: p.palette,
      }),
    [
      p.type,
      p.width,
      p.height,
      p.density,
      p.frequency,
      p.amplitude,
      animatedPhase,
      effectiveSeed,
      p.invert,
      p.fillChar,
      p.emptyChar,
      p.palette,
    ],
  )

  asciiRef.current = ascii

  useEffect(() => {
    if (!p.animate) return
    const id = window.setInterval(() => setTick((t) => t + 1), 50)
    return () => window.clearInterval(id)
  }, [p.animate])

  const glowPx = Math.round(p.appearance.glow * 24)

  return (
    <div
      className="app"
      style={{
        background: p.appearance.bgColor,
        color: p.appearance.fgColor,
      }}
    >
      <header className="header">
        <div>
          <p className="eyebrow">DialKit demo</p>
          <h1>ASCII Pattern Generator</h1>
          <p className="subtitle">
            Tweak parameters in the DialKit panel — patterns update live.
          </p>
        </div>
        <div className="meta">
          <span>{p.type}</span>
          <span>
            {p.width}×{p.height}
          </span>
        </div>
      </header>

      <pre
        className="canvas"
        style={{
          color: p.appearance.fgColor,
          fontSize: `${p.appearance.fontSize}px`,
          textShadow:
            glowPx > 0
              ? `0 0 ${glowPx}px ${p.appearance.fgColor}`
              : undefined,
        }}
        aria-label="Generated ASCII pattern"
      >
        {ascii}
      </pre>
    </div>
  )
}

export default function App() {
  return (
    <>
      <AsciiPatternGenerator />
      <DialRoot position="top-right" defaultOpen />
    </>
  )
}
