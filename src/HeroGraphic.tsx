import { Fragment, useId } from 'react'

type Point = readonly [number, number]
type Plane = readonly [Point, Point, Point, Point]

const leftWing: Plane = [[122, 250], [583, 92], [583, 475], [122, 402]]
const rightWing: Plane = [[583, 92], [910, 182], [910, 420], [583, 475]]

function interpolate([x1, y1]: Point, [x2, y2]: Point, scale: number): Point {
  return [x1 + (x2 - x1) * scale, y1 + (y2 - y1) * scale]
}

function project([topLeft, topRight, bottomRight, bottomLeft]: Plane, x: number, y: number): Point {
  return interpolate(interpolate(topLeft, topRight, x), interpolate(bottomLeft, bottomRight, x), y)
}

function toPoints(points: readonly Point[]) {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

function rectangle(plane: Plane, x: number, y: number, width: number, height: number) {
  return toPoints([
    project(plane, x, y),
    project(plane, x + width, y),
    project(plane, x + width, y + height),
    project(plane, x, y + height),
  ])
}

const leftBays = [0, 0.049, 0.105, 0.17, 0.245, 0.332, 0.433, 0.55, 0.684, 0.833, 1]
const rightBays = [0, 0.16, 0.305, 0.439, 0.562, 0.673, 0.771, 0.858, 0.933, 1]
const storeys = [0.119, 0.258, 0.397, 0.536, 0.675, 0.814]

type FacadeProps = {
  plane: Plane
  side: 'left' | 'right'
  concrete: string
  glass: string
}

function Facade({ plane, side, concrete, glass }: FacadeProps) {
  const isLeft = side === 'left'
  const bays = isLeft ? leftBays : rightBays

  return (
    <g>
      <polygon points={toPoints(plane)} fill={concrete} stroke="#405565" strokeWidth="1" />
      {storeys.map((y, floor) => (
        <Fragment key={y}>
          <polygon points={rectangle(plane, 0, y, 1, 0.1)} fill="#344a57" />
          {bays.slice(0, -1).map((x, column) => {
            const span = bays[column + 1] - x
            const light = (floor * 17 + column * 13) % 19 < 5
            return (
              <Fragment key={x}>
                <polygon points={rectangle(plane, x, y, span * 0.19, 0.103)} fill={concrete} />
                <polygon
                  points={rectangle(plane, x + span * 0.19, y + 0.012, span * 0.78, 0.077)}
                  fill={light ? (isLeft ? '#74888f' : '#8ca0a7') : glass}
                  stroke="#364c59"
                  strokeWidth="0.65"
                />
                <polyline
                  points={toPoints([
                    project(plane, x + span * 0.23, y + 0.064),
                    project(plane, x + span * 0.945, y + 0.064),
                  ])}
                  stroke="#c3cfd0"
                  strokeWidth="0.65"
                  opacity={light ? 0.74 : 0.3}
                />
                <polyline
                  points={toPoints([
                    project(plane, x + span * 0.59, y + 0.014),
                    project(plane, x + span * 0.59, y + 0.089),
                  ])}
                  stroke="#2f4350"
                  strokeWidth="1"
                />
              </Fragment>
            )
          })}
          <polygon points={rectangle(plane, 0, y + 0.091, 1, 0.017)} fill="#dae3e6" opacity="0.61" />
          <polygon points={rectangle(plane, 0, y + 0.109, 1, 0.009)} fill="#314250" opacity="0.35" />
        </Fragment>
      ))}
      <polygon points={rectangle(plane, 0, 0.037, 1, 0.041)} fill="#dae2e4" opacity=".8" />
      <polygon points={rectangle(plane, 0, 0.078, 1, 0.01)} fill="#27394b" opacity=".43" />
      <polygon points={rectangle(plane, 0, 0.945, 1, 0.055)} fill="#5c707d" opacity=".72" />
    </g>
  )
}

const pavingLines = Array.from({ length: 11 }, (_, i) => i)
const roofFins = Array.from({ length: 13 }, (_, i) => i)

export function HeroGraphic({ language }: { language: 'en' | 'zh' }) {
  const id = useId()
  const title = id + '-title'
  const sky = id + '-sky'
  const pavement = id + '-pavement'
  const southConcrete = id + '-south-concrete'
  const eastConcrete = id + '-east-concrete'
  const glass = id + '-glass'
  const texture = id + '-texture'
  const dots = id + '-dots'

  return (
    <svg
      aria-labelledby={title}
      role="img"
      width="100%"
      height="100%"
      viewBox="0 0 850 550"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={title}>
        {language === 'zh' ? '浣熊市研究园区的建筑透视图' : 'Architectural illustration of the Raccoon City research campus'}
      </title>
      <defs>
        <linearGradient id={sky} x1="0" x2="0.85" y1="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#ecf2f5" />
          <stop offset="0.5" stopColor="#c8d6dd" />
          <stop offset="1" stopColor="#9dacb8" />
        </linearGradient>
        <linearGradient id={pavement} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#8c9da8" />
          <stop offset="1" stopColor="#d0d9dc" />
        </linearGradient>
        <linearGradient id={southConcrete} x1="0" x2="0.88" y1="0" y2="1">
          <stop stopColor="#d0dce0" />
          <stop offset="0.62" stopColor="#a8bac2" />
          <stop offset="1" stopColor="#8195a2" />
        </linearGradient>
        <linearGradient id={eastConcrete} x1="0" x2="0.9" y1="1" y2="0">
          <stop stopColor="#7e929e" />
          <stop offset="1" stopColor="#bac9cc" />
        </linearGradient>
        <linearGradient id={glass} x1="0" x2="0.25" y1="0" y2="1">
          <stop stopColor="#38525f" />
          <stop offset="0.55" stopColor="#708691" />
          <stop offset="1" stopColor="#4a626e" />
        </linearGradient>
        <pattern id={dots} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.52" fill="#263e52" />
        </pattern>
        <pattern id={texture} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0h2m1 3h1" fill="none" stroke="#293f4b" strokeWidth=".5" />
        </pattern>
      </defs>

      <path d="M0 0h850v550H0z" fill={`url(#${sky})`} />
      <path d="M0 0h850v420H0z" fill={`url(#${dots})`} opacity=".12" />
      <g fill="none" stroke="#f9fbfd" strokeWidth=".65" opacity=".64">
        <path d="M58 67H343M58 50v34m118-17v8m113-8v8m54-25v34M48 133h378M58 126v14m118-14v14m113-14v14m114-14v14" />
        <path d="M87 173L581 61l254 73M581 49v26m254 46v28" />
      </g>
      <g fill="#627987" opacity=".62">
        <path d="M0 350h23v-14h19v15h30v-13h39v16h28v56H0z" />
        <path d="M735 323h29v-16h65v-19h21v122H735z" />
      </g>
      <path d="M0 404l245-25 605 28v143H0z" fill={`url(#${pavement})`} />
      <path d="M0 430l188-34 278 90L0 506zM570 481l280-39v43l-132 34z" fill="#657b88" opacity=".45" />
      <path d="M0 528l557-69 293 34v57H0z" fill="#cfdbdf" opacity=".3" />
      <g fill="none" stroke="#687f8d" strokeWidth=".7" opacity=".58">
        {pavingLines.map((i) => <path key={i} d={`M582 421L${-480 + i * 207} 550`} />)}
        <path d="M0 459l850-15M0 492l850-29M0 538l850-47" />
      </g>

      <path d="M77 275L121 254v163l-44-6z" fill="#7d919e" stroke="#536b79" strokeWidth=".9" />
      <path d="M77 275l45-22-18-9-42 21z" fill="#c8d4d9" />
      <path d="M62 266l15 9v136l-15-4z" fill="#556d7d" />
      <path d="M111 260L583 81l335 93-8 8L583 92 122 250z" fill="#dce4e5" stroke="#6e8594" strokeWidth=".8" />

      <Facade plane={leftWing} side="left" concrete={`url(#${southConcrete})`} glass={`url(#${glass})`} />
      <Facade plane={rightWing} side="right" concrete={`url(#${eastConcrete})`} glass={`url(#${glass})`} />

      <path d="M571 91l12-5 13 4v383l-13 5-12-4z" fill="#aebfc6" />
      <path d="M583 86l13 4v383l-13 5z" fill="#8da4b0" />
      <path d="M582.5 87v390" stroke="#e6edf0" strokeWidth="1.15" opacity=".8" />

      <g fill="#aec0c9" stroke="#6d8591" strokeWidth=".65">
        <path d="M307 166l106-41 82 14-99 38z" />
        <path d="M307 166v18l88 9v-16z" />
        <path d="M395 177v16l100-38v-16z" fill="#8198a6" />
        <path d="M344 157v-13l45-17 39 7v13l-43 17z" />
        <path d="M344 144l40 7 44-17m-44 17v13" fill="none" />
        <path d="M385 128V90m-8 14h16" fill="none" strokeWidth="1" />
      </g>
      <g stroke="#556f7e" strokeWidth=".75" opacity=".7">
        {roofFins.map((i) => <path key={i} d={`M${306 + i * 7} ${169 + i * 0.7}v14`} />)}
      </g>

      <g>
        <path d="M271 396l120-20 155 43-113 31z" fill="#dce5e6" stroke="#8196a3" strokeWidth=".7" />
        <path d="M271 396l162 54v10l-162-54z" fill="#98abb6" />
        <path d="M433 450l113-31v10l-113 31z" fill="#b2c3ca" />
        <path d="M277 407v21m41-7v21m51-4v18m64 4v19m103-50v22" stroke="#536c7a" strokeWidth="2.2" />
        <path d="M290 428l143 45 105-28v6l-105 31-143-46z" fill="#667f8b" opacity=".95" />
        <path d="M293 426l140 45 106-27" fill="none" stroke="#d5e2e6" strokeWidth="1.2" />
      </g>
      <g>
        <path d="M646 212l36 7v70l-36-2z" fill="#7c2740" opacity=".3" />
        <path d="M643 208l36 7v70l-36-2z" fill="#c8102e" />
        <path d="M650 226l22 3v22l-22-1z" fill="none" stroke="#f7e9e8" strokeWidth="1.15" />
        <path d="M653 247l9-14 8 16m-17 13l17 1m-17 4l12 1" fill="none" stroke="#f7e9e8" strokeWidth="1.8" />
      </g>
      <path d="M0 0h850v550H0z" fill={`url(#${texture})`} opacity=".12" />
      <g fill="none" stroke="#eaf1f4" strokeWidth="1.2" opacity=".82">
        <path d="M29 53V29h24m744 0h24v24M29 497v24h24m744 0h24v-24" />
        <path d="M784 93h32m-16-16v32M43 472h28m-14-14v28" strokeWidth=".75" />
      </g>
    </svg>
  )
}
