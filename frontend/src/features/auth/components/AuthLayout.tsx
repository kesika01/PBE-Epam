import type { ReactNode, SVGProps } from 'react'
import CalendarIcon from '@epam/assets/icons/action-calendar-fill.svg?react'
import PinIcon from '@epam/assets/icons/action-map_pin-outline.svg?react'
import css from '../styles/AuthLayout.module.css'

const FINDERS = [
  [0, 0],
  [14, 0],
  [0, 14],
]

const MODULES = [
  [14, 14], [18, 14], [22, 14], [16, 16], [20, 16], [14, 18], [18, 18], [22, 18],
  [16, 20], [20, 20], [14, 22], [22, 22], [10, 10], [12, 12], [10, 14], [12, 8],
]

/** QR-code glyph used as the AttendX brand mark and as a subtle background motif. */
function QrMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      {FINDERS.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path fillRule="evenodd" d={`M${x} ${y}h10v10H${x}zM${x + 2} ${y + 2}v6h6v-6z`} />
          <rect x={x + 3.5} y={y + 3.5} width="3" height="3" />
        </g>
      ))}
      {MODULES.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="2" height="2" />
      ))}
    </svg>
  )
}

const CURRENT_YEAR = new Date().getFullYear()

const FEATURES = [
  { icon: CalendarIcon, text: 'Schedule meetings and book rooms' },
  { icon: QrMark, text: 'Check in by scanning a QR code' },
  { icon: PinIcon, text: 'Verify attendance with geolocation' },
]

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className={css.shell}>
      <aside className={css.brand}>
        <QrMark className={css.motif} />
        <div className={css.logo}>
          <span className={css.logoMark}>
            <QrMark width={22} height={22} />
          </span>
          <span className={css.wordmark}>AttendX</span>
        </div>

        <div className={css.pitch}>
          <h2 className={css.headline}>Every meeting, accounted for.</h2>
          <p className={css.lead}>Plan meetings, reserve rooms and record who attended.</p>
          <ul className={css.features}>
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className={css.feature}>
                <span className={css.featureIcon}>
                  <Icon width={18} height={18} fill="currentColor" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className={css.copyright}>&copy; {CURRENT_YEAR} AttendX</p>
      </aside>

      <main className={css.main}>
        <div className={css.mobileLogo}>
          <span className={css.logoMark}>
            <QrMark width={22} height={22} />
          </span>
          <span className={css.mobileWordmark}>AttendX</span>
        </div>

        <div className={css.content}>
          <header className={css.header}>
            <h1 className={css.title}>{title}</h1>
            <p className={css.subtitle}>{subtitle}</p>
          </header>
          {children}
          <div className={css.footer}>{footer}</div>
        </div>
      </main>
    </div>
  )
}
