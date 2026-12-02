import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const copy = {
  en: {
    description: 'An animated double helix drawn from a simulated archival signal.',
    label: 'Synthetic signal',
    running: 'Running',
    paused: 'Paused',
    pause: 'Pause signal',
    play: 'Resume signal',
  },
  zh: {
    description: '以模拟档案信号绘制的动态双螺旋图。',
    label: '模拟信号',
    running: '运行中',
    paused: '已暂停',
    pause: '暂停信号',
    play: '恢复信号',
  },
}

const minMotionQuery = '(prefers-reduced-motion: reduce)'
const stepCount = 92

// The geometry is purely decorative. Its motion follows a periodic waveform.
function drawSignal(context: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const centerY = height * 0.49
  const marginX = width * 0.105
  const spanX = width - marginX * 2
  const amplitude = height * 0.25
  const phase = time * 0.0016
  const turns = width < 400 ? 1.4 : 1.9
  const centerX = width * 0.5

  context.fillStyle = '#0b1016'
  context.fillRect(0, 0, width, height)

  const ambient = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, width * 0.53)
  ambient.addColorStop(0, '#371620')
  ambient.addColorStop(0.54, '#14151d')
  ambient.addColorStop(1, '#0a0f15')
  context.fillStyle = ambient
  context.fillRect(0, 0, width, height)

  context.beginPath()
  const gridGap = width < 390 ? 18 : 24
  for (let x = (centerX % gridGap) + 0.5; x < width; x += gridGap) {
    context.moveTo(x, 0)
    context.lineTo(x, height)
  }
  for (let y = (centerY % gridGap) + 0.5; y < height; y += gridGap) {
    context.moveTo(0, y)
    context.lineTo(width, y)
  }
  context.strokeStyle = '#43556138'
  context.lineWidth = 1
  context.stroke()

  context.lineWidth = 0.75
  context.setLineDash([6, 8])
  context.strokeStyle = '#e5778845'
  context.beginPath()
  context.moveTo(0, centerY)
  context.lineTo(width, centerY)
  context.moveTo(centerX, 0)
  context.lineTo(centerX, height)
  context.stroke()
  context.setLineDash([])

  const strands = [new Path2D(), new Path2D()]
  const pins = new Path2D()
  const reflections = new Path2D()

  for (let i = 0; i <= stepCount; i++) {
    const position = i / stepCount
    const angle = position * Math.PI * 2 * turns - phase
    const envelope = 0.62 + Math.sin(position * Math.PI) * 0.38
    const offset = Math.sin(angle) * amplitude * envelope
    const twist = Math.cos(angle) * Math.min(width * 0.017, 13)
    const x = marginX + position * spanX
    const y1 = centerY + offset
    const y2 = centerY - offset

    if (i === 0) {
      strands[0].moveTo(x + twist, y1)
      strands[1].moveTo(x - twist, y2)
    } else {
      strands[0].lineTo(x + twist, y1)
      strands[1].lineTo(x - twist, y2)
    }

    if (i % 4 === 0) {
      pins.moveTo(x + twist, y1)
      pins.lineTo(x - twist, y2)
      const foregroundX = twist > 0 ? x + twist : x - twist
      const foregroundY = twist > 0 ? y1 : y2
      reflections.moveTo(foregroundX + 2, foregroundY)
      reflections.arc(foregroundX, foregroundY, 2, 0, Math.PI * 2)
    }
  }

  context.lineWidth = 1
  context.strokeStyle = '#f37b8a61'
  context.stroke(pins)

  context.lineJoin = 'round'
  context.lineCap = 'round'
  for (const line of strands) {
    context.lineWidth = 8
    context.strokeStyle = '#ff334824'
    context.stroke(line)
    context.lineWidth = 3.5
    context.strokeStyle = '#ff33483e'
    context.stroke(line)
  }
  const signalColor = context.createLinearGradient(marginX, 0, width - marginX, 0)
  signalColor.addColorStop(0, '#e84164')
  signalColor.addColorStop(0.44, '#ffd2d7')
  signalColor.addColorStop(0.7, '#ff526d')
  signalColor.addColorStop(1, '#d92b47')
  context.lineWidth = 1.6
  context.strokeStyle = signalColor
  context.stroke(strands[0])
  context.strokeStyle = '#ff6e83ba'
  context.stroke(strands[1])
  context.fillStyle = '#ffd8dc'
  context.fill(reflections)

  const scanX = marginX + ((time / 6_200) % 1) * spanX
  const scan = context.createLinearGradient(scanX - 23, 0, scanX + 4, 0)
  scan.addColorStop(0, '#ff2a3c00')
  scan.addColorStop(1, '#ff2a3c29')
  context.fillStyle = scan
  context.fillRect(scanX - 23, 0, 27, height)
  context.fillStyle = '#ff597069'
  context.fillRect(scanX + 3, 0, 1, height)

  const corners = new Path2D(`M16 30V16h14 M${width - 30} 16h14v14 M16 ${height - 30}v14h14 M${width - 30} ${height - 16}h14v-14`)
  context.lineWidth = 1
  context.strokeStyle = '#a65b6a90'
  context.stroke(corners)
}

export function TerminalGraphic({ language, className }: { language: 'en' | 'zh'; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const elapsedRef = useRef(0)
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !window.matchMedia(minMotionQuery).matches)
  const text = copy[language]

  useEffect(() => {
    const preference = window.matchMedia(minMotionQuery)
    const updateMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false)
    }
    preference.addEventListener('change', updateMotionPreference)
    return () => preference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !context) return

    let width = 0
    let height = 0
    let frameId = 0
    let lastFrame = 0
    let visible = !('IntersectionObserver' in window)

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = Math.max(1, bounds.width)
      height = Math.max(1, bounds.height)
      const density = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * density)
      canvas.height = Math.round(height * density)
      context.setTransform(density, 0, 0, density, 0, 0)
      drawSignal(context, width, height, elapsedRef.current)
    }

    const animate = (now: number) => {
      elapsedRef.current += lastFrame ? Math.min(now - lastFrame, 32) : 0
      lastFrame = now
      drawSignal(context, width, height, elapsedRef.current)
      frameId = requestAnimationFrame(animate)
    }

    const updateAnimation = () => {
      if (visible && playing && !document.hidden) {
        if (!frameId) frameId = requestAnimationFrame(animate)
      } else {
        cancelAnimationFrame(frameId)
        frameId = 0
        lastFrame = 0
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        updateAnimation()
      })
      : undefined

    resize()
    resizeObserver.observe(canvas)
    intersectionObserver?.observe(canvas)
    document.addEventListener('visibilitychange', updateAnimation)
    updateAnimation()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      document.removeEventListener('visibilitychange', updateAnimation)
    }
  }, [playing])

  return (
    <figure className={className} style={{ margin: 0, minWidth: 0, background: '#0b1016' }}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={text.description}
        style={{ display: 'block', width: '100%', height: 'clamp(205px, 29vw, 304px)' }}
      />
      <figcaption
        style={{
          minHeight: 42,
          padding: '3px 12px 3px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          color: 'var(--muted, #a6b1be)',
          borderTop: '1px solid var(--line, #293441)',
          fontFamily: 'var(--mono, monospace)',
          fontSize: 11,
          letterSpacing: '0.055em',
          textTransform: 'uppercase',
        }}
      >
        <span>
          {text.label}
          <span aria-hidden="true"> / </span>
          <span role="status">{playing ? text.running : text.paused}</span>
        </span>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            background: 'transparent',
            border: 0,
            color: 'var(--ink, #f6f7fa)',
            cursor: 'pointer',
            padding: '5px 4px',
            font: 'inherit',
            minHeight: 36,
          }}
        >
          {playing ? text.pause : text.play}
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
        </button>
      </figcaption>
    </figure>
  )
}
