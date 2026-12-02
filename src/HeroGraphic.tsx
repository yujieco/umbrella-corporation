import { useId } from 'react'

const floorSeams = [-440, -180, 12, 175, 310, 425, 525, 627, 743, 879, 1042, 1234, 1460]
const ceilingSeams = [-110, 57, 185, 296, 411, 514, 625, 750, 896, 1050]
const benchItems = [
  { x: 484, width: 14, height: 23 },
  { x: 505, width: 7, height: 15 },
  { x: 516, width: 9, height: 19 },
  { x: 637, width: 12, height: 14 },
  { x: 659, width: 7, height: 20 },
]

export function HeroGraphic({ language }: { language: 'en' | 'zh' }) {
  const id = useId()
  const title = `${id}-title`
  const paint = (name: string) => `url(#${id}-${name})`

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
        {language === 'zh'
          ? '1998 年浣熊市实验室档案。一扇暖光照亮的观察窗后，研究人员俯身于工作台前。'
          : 'A 1998 Raccoon City laboratory archive. A researcher leans over a bench behind a warmly lit observation window.'}
      </title>
      <defs>
        <linearGradient id={`${id}-ceiling`} x2=".42" y2="1">
          <stop stopColor="#111a24" />
          <stop offset=".74" stopColor="#3b4d59" />
          <stop offset="1" stopColor="#41565c" />
        </linearGradient>
        <linearGradient id={`${id}-leftWall`} x1="0" y1=".55" x2="1" y2=".42">
          <stop stopColor="#131c26" />
          <stop offset=".36" stopColor="#26333f" />
          <stop offset="1" stopColor="#4f626a" />
        </linearGradient>
        <linearGradient id={`${id}-rightWall`} x1="0" y1=".4" x2="1" y2=".62">
          <stop stopColor="#51636a" />
          <stop offset=".5" stopColor="#222e38" />
          <stop offset="1" stopColor="#0e1720" />
        </linearGradient>
        <linearGradient id={`${id}-floor`} x1=".55" y1="0" x2=".55" y2="1">
          <stop stopColor="#566568" />
          <stop offset=".35" stopColor="#36444c" />
          <stop offset="1" stopColor="#16222c" />
        </linearGradient>
        <linearGradient id={`${id}-stone`} x1="0" y1="0" x2="1" y2=".88">
          <stop stopColor="#556467" />
          <stop offset=".65" stopColor="#405056" />
          <stop offset="1" stopColor="#28353d" />
        </linearGradient>
        <linearGradient id={`${id}-room`} x1=".55" y1="0" x2=".52" y2="1">
          <stop stopColor="#97856f" />
          <stop offset=".32" stopColor="#c9b897" />
          <stop offset=".61" stopColor="#b4a485" />
          <stop offset="1" stopColor="#686654" />
        </linearGradient>
        <linearGradient id={`${id}-coat`} x1="0" y1=".26" x2="1" y2=".74">
          <stop stopColor="#706f64" />
          <stop offset=".39" stopColor="#a49c87" />
          <stop offset=".74" stopColor="#ded2b1" />
          <stop offset="1" stopColor="#a89c80" />
        </linearGradient>
        <linearGradient id={`${id}-glassReflection`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e0eefa" stopOpacity=".34" />
          <stop offset=".45" stopColor="#a9cad5" stopOpacity="0" />
          <stop offset=".85" stopColor="#c2d5d4" stopOpacity=".14" />
          <stop offset="1" stopColor="#a7bec5" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#fff6dd" stopOpacity=".9" />
          <stop offset=".45" stopColor="#f3d4a2" stopOpacity=".42" />
          <stop offset="1" stopColor="#d9aa75" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-floorLight`}>
          <stop stopColor="#dec4a0" stopOpacity=".54" />
          <stop offset=".45" stopColor="#b49d79" stopOpacity=".19" />
          <stop offset="1" stopColor="#a78e6d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-vignette`} cx=".62" cy=".53" r=".68">
          <stop offset=".31" stopColor="#10141a" stopOpacity="0" />
          <stop offset=".72" stopColor="#0c121c" stopOpacity=".13" />
          <stop offset="1" stopColor="#0b1018" stopOpacity=".68" />
        </radialGradient>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <clipPath id={`${id}-window`}>
          <rect x="386" y="164" width="305" height="204" />
        </clipPath>
      </defs>

      <rect width="850" height="550" fill="#23313c" />

      {/* The surfaces meet behind the observation window, drawing the eye down the corridor. */}
      <path d="M0 0h850L706 146H344z" fill={paint('ceiling')} />
      <path d="M0 0l344 146v237L0 549z" fill={paint('leftWall')} />
      <path d="M850 0L706 146v237l144 167z" fill={paint('rightWall')} />
      <path d="M0 550l344-167h362l144 167z" fill={paint('floor')} />

      <g fill="none" stroke="#92a7ad" strokeWidth=".8" opacity=".21">
        {ceilingSeams.map((x) => <path key={x} d={`M546 264L${x} 0`} />)}
        <path d="M39 15h790M116 48h684M193 79h572M254 109h477M301 128h413" />
      </g>
      <path d="M75 0l327 143 20-4L161 0zm657 0L606 141h13L786 0z" fill="#131e29" opacity=".8" />
      <path d="M5 0l345 146 8-4L33 0zm824 0L697 147l10 2L850 18V0z" fill="#576b75" opacity=".52" />
      <path d="M369 23h142l-5 11H392zm37 30h104l-4 8h-81zm25 25h75l-4 6h-59zm19 20h54l-2 5h-42z" fill="#aec3cc" opacity=".28" />
      <path d="M372 26h133m-99 29h101m-75 25h72m-54 20h53" stroke="#c6d8d8" opacity=".6" />

      <g fill="none" stroke="#a8c0c5" opacity=".29" strokeWidth=".85">
        {floorSeams.map((x) => <path key={x} d={`M537 273L${x} 550`} />)}
        <path d="M213 428h534M154 454h618M84 490h717M4 530h828" />
      </g>
      <ellipse cx="532" cy="440" rx="236" ry="127" fill={paint('floorLight')} transform="rotate(3 532 440)" />
      <path d="M404 388h252l92 151-435-28z" fill="#c5aa83" opacity=".055" />
      <path d="M562 407l16 104m-27-106-14 77" stroke="#c6af8e" opacity=".21" strokeWidth="2" />
      <path d="M0 523l341-147 12 8L0 549zM708 377l142 139v23L700 385z" fill="#131c23" />
      <path d="M0 525l342-147m368 0 140 144" fill="none" stroke="#84969c" opacity=".72" />

      {/* Steel interior, conduit, and equipment on the corridor side of the glass. */}
      <path d="M0 61l344 107v12L0 91zm0 315 344-32v10L0 411z" fill="#15232d" opacity=".84" />
      <path d="M0 66l344 106M0 379l344-33" fill="none" stroke="#849ca8" opacity=".55" />
      <path d="M0 98l344 86v143L0 342z" fill="#354550" opacity=".39" />
      <path d="M0 138l344 64M0 345l344-16" stroke="#97aeb4" opacity=".31" />
      <path d="M53 134l99 25v188l-99 15z" fill="#141e27" stroke="#758d99" />
      <path d="M70 148l66 18v167l-66 9z" fill="#303b42" />
      <path d="M72 153l60 17v7l-60-15zm0 19 60 16v6l-60-15zm0 20 60 15v6l-60-13zm0 19 60 13v6l-60-12z" fill="#141e27" opacity=".89" />
      <path d="M88 278l36 3v15l-36 1z" fill="#202c35" stroke="#72888d" />
      <path d="M96 283h18v2H96z" fill="#bac4aa" opacity=".63" />
      <path d="M65 149v191m84-182v186m52-172v126m-8 8 139 5V204L193 173z" fill="none" stroke="#97aeb4" opacity=".3" />
      <path d="M198 181l125 27v95l-125-4z" fill="#222e36" opacity=".8" />
      <path d="M204 190l112 23v84l-112-5z" fill="#30414a" />
      <path d="M211 198l97 20v53l-97-2z" fill="#172730" stroke="#80949a" strokeWidth=".85" />
      <path d="M224 237l12 2 11-13 10 21 10-10 11 6 15-9" fill="none" stroke="#a9beb2" strokeWidth="1.2" opacity=".7" />
      <path d="M216 251l85 5m-76-45v51m18-48v49m18-46v47m18-42v42m18-38v39" fill="none" stroke="#8dafa5" opacity=".21" />
      <path d="M216 280l52 2m8 0 11 .5m7 .5 10 .5" stroke="#9db5b7" strokeWidth="2" opacity=".6" />
      <path d="M0 370l169-16 61 23-175 46L0 416z" fill="#526571" />
      <path d="M0 415l55 8 175-46-1 18-175 50L0 443z" fill="#22313c" />
      <path d="M0 416l55 8 175-46" stroke="#a6bac2" opacity=".6" />
      <path d="M0 442l54 3 174-50v29L0 533z" fill="#17232d" />
      <path d="M12 456l40 4 151-51m-122 56 99-39m-91 53 63-28" stroke="#586e77" opacity=".49" />

      <path d="M711 178L850 79v326l-139-45z" fill="#202d36" stroke="#4c606c" />
      <path d="M732 181l118-72v259l-118-34z" fill="#18242e" />
      <path d="M744 210l67-38v157l-67-16zm10 4 44-23v53l-44 14z" fill="#324450" stroke="#5f7680" />
      <path d="M758 222l34-16v32l-34 11z" fill="#131f29" />
      <path d="M766 232l17-7m-17 11 12-5m-21 47 39-2m-39 6 39-1m-39 5h39m-39 5 39 1m-39 4 39 3" stroke="#8ba0a5" opacity=".38" />
      <path d="M773 222l8-3" stroke="#e46b5b" strokeWidth="2" />
      <path d="M816 89v306l-8 13v-297zm19-14v329l15 55V60z" fill="#111b25" />
      <path d="M824 88v314m-8-258 8-5m-8 192 8 3" stroke="#7a8e95" opacity=".7" />

      {/* Behind the illuminated observation window. */}
      <path d="M337 138h375v254H337z" fill={paint('stone')} />
      <path d="M337 139h375v11H337z" fill="#667982" />
      <path d="M336 151h377v2H336z" fill="#17252e" />
      <path d="M350 163h23v216h-23zM696 163h9v216h-9z" fill="#25353d" />
      <path d="M344 166v210m23-212v217m336-214v210" fill="none" stroke="#a0aeb1" opacity=".48" />
      <path d="M347 218h22v31h-22z" fill="#1d2b36" />
      <path d="M351 222h14v10h-14z" fill="#a2433d" />
      <path d="M354 227h8" stroke="#f1b184" opacity=".8" />
      <path d="M351 238h9m-9 4h7" stroke="#93a4a8" opacity=".53" />

      <rect x="373" y="151" width="326" height="227" rx="1" fill="#26343a" stroke="#97a2a0" />
      <g clipPath={paint('window')}>
        <rect x="385" y="163" width="308" height="207" fill={paint('room')} />
        <path d="M386 163h305l-44 36-219 5zm0 204 43-29 220-1 42 30z" fill="#5a5449" opacity=".72" />
        <path d="M426 188h221v153H426z" fill="#9c9079" />
        <path d="M430 192h214v78H430z" fill="#aca087" />
        <path d="M433 193v74m35-74v74m149-74v74m27-74v74M429 252h218" fill="none" stroke="#655d4f" strokeWidth="1.4" opacity=".7" />
        <ellipse cx="550" cy="242" rx="155" ry="117" fill={paint('light')} />
        <path d="M447 181h155l-6 5H452z" fill="#e5c694" opacity=".66" />
        <path d="M452 183h145" stroke="#fff0c5" strokeWidth="3.7" />
        <path d="M386 163l42 39v138l-42 29zm305 0-44 35v140l44 29z" fill="#4e4d42" opacity=".5" />
        <path d="M388 217l39 13m-39 44 39 0m223-45 39-15m-39 57 39-5" stroke="#dbcb9e" opacity=".33" />
        <path d="M399 235l27 7v59l-27 3zm254 7 25-7v55l-25-4z" fill="#535149" />
        <path d="M402 241l21 4v50l-21 3zm255 3 17-5v44l-17-2z" fill="#827966" />
        <path d="M402 257l21 3m-21 15 21 1m234-17 17-4m-17 20 17-1" stroke="#c8b493" opacity=".55" />
        <path d="M459 204h73v62h-73z" fill="#817762" stroke="#ddd0ab" strokeWidth="2" />
        <path d="M464 209h63v53h-63z" fill="#b9ae90" />
        <path d="M470 228h50m-50 17h50m-38-30v40m14-40v40m13-40v40" stroke="#827a65" opacity=".54" />
        <path d="M606 209h38v43h-38z" fill="#756956" />
        <path d="M609 212h30v25h-30z" fill="#b5ab8d" />
        <path d="M613 218h20m-20 4h16m-16 4h12" stroke="#564e40" opacity=".65" />
        <path d="M434 283h210v48H434z" fill="#635c50" />
        <path d="M435 275h208v9H435z" fill="#e7d4a6" />
        <path d="M442 290h194m-160-5v38m50-38v38m60-38v38" stroke="#a29579" opacity=".65" />
        <path d="M448 259h22v16h-22z" fill="#716854" />
        <path d="M451 262h16v4h-16z" fill="#a89c81" />
        <path d="M617 256h22v19h-22z" fill="#6e6554" />
        <path d="M620 260h14v7h-14z" fill="#9f9779" />

        {/* A quiet human figure and layered bench silhouettes give the scale of the room. */}
        <ellipse cx="567" cy="341" rx="39" ry="16" fill="#3d3c35" opacity=".61" />
        <path d="M557 264c-12 4-23 14-25 28l-6 52 64 4 7-43 11 1 14-8-3-8-16 4-15-18c-5-7-13-12-22-13z" fill={paint('coat')} stroke="#686455" strokeWidth="1.4" />
        <path d="M541 276l-3 21 6 9 1 17m17-42-2 23 8 10v15m14-50 6 12 11 9 10-2" fill="none" stroke="#ece0c1" strokeWidth="1.6" opacity=".62" />
        <path d="M551 262l5 12 11-3 7-8-4-10z" fill="#716c5d" />
        <path d="M548 248c-1-10 4-19 16-19 12 1 17 8 17 17l-3 13-9 7-12-5-6-7z" fill="#987f66" />
        <path d="M550 254l-2-5c-2-4-1-9 0-11 3-7 10-11 17-10 8 0 14 4 17 10l-1 9-4-1-4-6-8 3-7 0-4 5-1 7z" fill="#393b35" />
        <path d="M573 247l4 2-2 3m-10 7 6 1" fill="none" stroke="#635243" strokeWidth="1.1" />
        <path d="M574 251l6-2-2 11-9 6-5-4-2-8 5 1z" fill="#c7c4a6" />
        <path d="M562 252l-7-5m15 4 8-2" fill="none" stroke="#d2c6a6" opacity=".8" />
        <path d="M542 229l12-12m-2 10 13-4" stroke="#f3dcad" opacity=".18" />
        <path d="M612 294l6-6 8 0 3 3-5 6-9 2z" fill="#8d816a" />

        <path d="M459 313h207l18 11-213 6z" fill="#a99672" stroke="#d1ba92" strokeWidth="1" />
        <path d="M471 330l213-6v9l-213 6z" fill="#3b413a" />
        <path d="M481 337v32m56-34v36m115-38v37m19-39v42" stroke="#46453b" strokeWidth="6" />
        <path d="M477 341h180v4H477z" fill="#6e6654" />
        <g fill="#5f594c" stroke="#ddd0a7" strokeWidth=".65">
          {benchItems.map(({ x, width, height }) => (
            <rect key={x} x={x} y={313 - height} width={width} height={height} rx="1.4" />
          ))}
        </g>
        <path d="M474 311h42m119 4h35" stroke="#ead5ad" opacity=".67" />
        <path d="M488 298h7m12 7h3m10-2h4m139 3h3" stroke="#a3a891" strokeWidth="2.2" />
        <path d="M569 310h43l5 6h-42z" fill="#7d715c" stroke="#c5b08a" />
        <path d="M620 292h20v22h-20z" fill="#47473d" stroke="#beb08e" />
        <path d="M623 296h14v11h-14z" fill="#a3aa88" />
        <path d="M625 301h9m-9 3h6" stroke="#53574a" opacity=".7" />

        <path d="M385 169h305v203H385z" fill={paint('glassReflection')} />
        <path d="M393 365l85-202h25l-83 202zm93 0 80-202h11l-78 202z" fill="#e2dfbf" opacity=".11" />
        <path d="M409 175h259m-273 9h216" stroke="#fbebc8" opacity=".28" />
      </g>
      <path d="M381 156h313v220H381zM387 164h304v204H387z" fill="#26343a" fillRule="evenodd" />
      <path d="M386 165h302m-303 1v200m305-198v199H386" fill="none" stroke="#c2bda4" opacity=".73" />
      <path d="M503 164h5v205h-5z" fill="#323c3d" />
      <path d="M507 164v205" stroke="#d6c3a0" opacity=".65" />
      <path d="M377 371h318l10 9H367z" fill="#5e6460" />
      <path d="M368 380h338v8H368z" fill="#243139" />
      <path d="M369 379h336" stroke="#bcc0b0" opacity=".61" />

      {/* Near edges are deliberately darker than the middle distance. */}
      <path d="M0 0h109l7 12 19 12H74l-22 526H0z" fill="#101922" />
      <path d="M52 550h13L89 6H74z" fill="#4b5f6d" opacity=".64" />
      <path d="M60 550L81 5" stroke="#97aab3" opacity=".62" />
      <path d="M850 0h-22l-6 550h28z" fill="#111b24" />
      <path d="M831 0l-6 550" stroke="#6e838e" opacity=".67" />
      <path d="M0 0h850v550H0z" fill={paint('vignette')} />
      <rect width="850" height="550" fill="#8e9290" filter={paint('grain')} opacity=".13" style={{ mixBlendMode: 'soft-light' }} />
    </svg>
  )
}
