export type PatternType =
  | 'waves'
  | 'checker'
  | 'spiral'
  | 'rings'
  | 'diamonds'
  | 'noise'
  | 'plasma'
  | 'cross'

export type PatternParams = {
  type: PatternType
  width: number
  height: number
  density: number
  frequency: number
  amplitude: number
  phase: number
  seed: number
  invert: boolean
  fillChar: string
  emptyChar: string
  palette: string
}

const RAMP = ' .:-=+*#%@'

function hash(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.3) * 43758.5453
  return n - Math.floor(n)
}

function pickChar(value: number, fill: string, empty: string, palette: string): string {
  const ramp = palette.length > 1 ? palette : RAMP
  const clamped = Math.max(0, Math.min(1, value))
  if (clamped < 0.08) return empty || ' '
  if (clamped > 0.92) return fill || '#'
  const idx = Math.floor(clamped * (ramp.length - 1))
  return ramp[idx] ?? fill
}

export function generatePattern(params: PatternParams): string {
  const {
    type,
    width,
    height,
    density,
    frequency,
    amplitude,
    phase,
    seed,
    invert,
    fillChar,
    emptyChar,
    palette,
  } = params

  const cols = Math.max(8, Math.round(width))
  const rows = Math.max(6, Math.round(height))
  const cx = cols / 2
  const cy = rows / 2
  const maxRadius = Math.hypot(cx, cy)
  const lines: string[] = []

  for (let y = 0; y < rows; y++) {
    let row = ''
    for (let x = 0; x < cols; x++) {
      const nx = x / cols
      const ny = y / rows
      const dx = x - cx
      const dy = y - cy
      const dist = Math.hypot(dx, dy) / maxRadius
      const angle = Math.atan2(dy, dx)

      let value = 0

      switch (type) {
        case 'waves':
          value =
            (Math.sin((x / density) * frequency + phase) +
              Math.cos((y / density) * frequency + phase * 0.7)) /
              2
          value = value * amplitude + 0.5
          break
        case 'checker':
          value = ((Math.floor(x / density) + Math.floor(y / density)) % 2) ^ (invert ? 1 : 0)
          break
        case 'spiral': {
          const spiral = (angle + Math.PI) / (Math.PI * 2) + dist * frequency * 3
          value = Math.sin(spiral * Math.PI * 2 + phase) * 0.5 + 0.5
          break
        }
        case 'rings':
          value = Math.sin((dist * frequency * 12 + phase) * Math.PI) * 0.5 + 0.5
          break
        case 'diamonds': {
          const manhattan = (Math.abs(dx) + Math.abs(dy)) / maxRadius
          value = Math.sin((manhattan * frequency * 8 + phase) * Math.PI) * 0.5 + 0.5
          break
        }
        case 'noise':
          value = hash(x * density * 0.1, y * density * 0.1, seed)
          break
        case 'plasma':
          value =
            (Math.sin(nx * frequency * 10 + phase) +
              Math.sin(ny * frequency * 10 + phase * 1.3) +
              Math.sin((nx + ny) * frequency * 8 + phase * 0.8) +
              Math.sin(Math.hypot(nx - 0.5, ny - 0.5) * frequency * 12 + phase)) /
            4
          value = value * amplitude + 0.5
          break
        case 'cross': {
          const stripeX = Math.abs((x % density) - density / 2) / (density / 2)
          const stripeY = Math.abs((y % density) - density / 2) / (density / 2)
          value = 1 - Math.min(stripeX, stripeY)
          value = Math.sin((value + phase * 0.1) * Math.PI * frequency) * 0.5 + 0.5
          break
        }
      }

      if (invert) value = 1 - value
      row += pickChar(value, fillChar, emptyChar, palette)
    }
    lines.push(row)
  }

  return lines.join('\n')
}
