import CheckIcon from '@epam/assets/icons/notification-check-fill.svg?react'
import { Text } from '@epam/uui'
import { PASSWORD_RULES } from '../schemas'
import css from '../styles/PasswordStrength.module.css'

const LEVELS = [
  { label: 'Too weak', tone: 'weak' },
  { label: 'Weak', tone: 'weak' },
  { label: 'Fair', tone: 'fair' },
  { label: 'Good', tone: 'good' },
  { label: 'Strong', tone: 'strong' },
  { label: 'Strong', tone: 'strong' },
] as const

export function PasswordStrength({ value }: { value: string }) {
  if (!value) return null

  const results = PASSWORD_RULES.map((rule) => ({ rule, met: rule.test(value) }))
  const score = results.filter((r) => r.met).length
  const level = LEVELS[score]
  const filledSegments = Math.min(4, Math.max(score - 1, 1))

  return (
    <div className={css.root}>
      <div className={css.meterRow}>
        <div className={css.meter} data-tone={level.tone} aria-hidden="true">
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className={i <= filledSegments ? css.segmentOn : css.segment} />
          ))}
        </div>
        <Text size="18" fontSize="12" lineHeight="18" color="secondary" cx={css.levelLabel}>
          Password strength: {level.label}
        </Text>
      </div>
      <ul className={css.rules} aria-label="Password requirements">
        {results.map(({ rule, met }) => (
          <li key={rule.id} className={met ? css.ruleMet : css.rule}>
            <span className={css.ruleIcon} aria-hidden="true">
              {met ? <CheckIcon width={14} height={14} /> : <span className={css.dot} />}
            </span>
            <span>{rule.label}</span>
            <span className={css.srOnly}>{met ? ' (met)' : ' (not met)'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
