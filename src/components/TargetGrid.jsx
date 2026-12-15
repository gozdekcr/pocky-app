import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney, formatPeriodRange } from '../format.js'
import {
  TARGET_PERIOD,
  getCurrentPeriodKey,
  getLastPeriods,
  getPeriodSpending,
  toDateString,
} from '../period.js'

// Each period gets one of these states (colors in index.css):
// 'under' = spent ≤ target, 'over' = spent > target,
// 'empty' = no target, 'current' = the current period, still in progress.
function getStatus(isCurrent, target, spent) {
  if (isCurrent) return 'current'
  if (target === undefined) return 'empty'
  return spent <= target ? 'under' : 'over'
}

// Goals and Home: one square per period, like GitHub's contribution graph.
// band = Home's wide band at the bottom: text on the left, squares on the right (index.css).
function TargetGrid({ transactions, targets, band = false }) {
  const boxClass = band ? 'grid-band' : 'card'
  const { t } = useTranslation()
  // Texts that name the period ("this week") live under target.<period id>.
  const periodText = `target.${TARGET_PERIOD.id}`
  const currentKey = getCurrentPeriodKey()
  // The period whose details are shown under the grid (hovered, focused or tapped).
  const [selectedKey, setSelectedKey] = useState(currentKey)

  const periods = getLastPeriods().map((start) => {
    const key = toDateString(start)
    const target = targets[key]
    const spent = getPeriodSpending(transactions, key)
    return { key, start, target, spent, status: getStatus(key === currentKey, target, spent) }
  })

  const hasAnyTarget = periods.some((period) => period.target !== undefined)
  if (!hasAnyTarget) {
    return (
      <section className={boxClass}>
        <h2 className="grid-title">{t('target.grid.title')}</h2>
        <p className="muted grid-subtitle">{t(`${periodText}.gridEmpty`)}</p>
      </section>
    )
  }

  // The text for one period, e.g. "8–14 Ara: 64,00 TL / 100,00 TL".
  function describe(period) {
    const range = formatPeriodRange(period.start)
    const text =
      period.target === undefined
        ? t('target.grid.noTarget', { range })
        : t('target.grid.spentOf', {
            range,
            spent: formatMoney(period.spent),
            target: formatMoney(period.target),
          })
    return period.status === 'current' ? t('target.grid.inProgress', { text }) : text
  }

  const selected = periods.find((period) => period.key === selectedKey) ?? periods[periods.length - 1]

  // Finished periods that had a target, for the summary line.
  const finished = periods.filter((period) => period.status === 'under' || period.status === 'over')
  const underCount = finished.filter((period) => period.status === 'under').length

  // Legend texts: the "current" one names the period ("This week").
  const legend = [
    { status: 'under', text: t('target.grid.legend.under') },
    { status: 'over', text: t('target.grid.legend.over') },
    { status: 'empty', text: t('target.grid.legend.empty') },
    { status: 'current', text: t(`${periodText}.legendCurrent`) },
  ]

  return (
    <section className={boxClass}>
      <h2 className="grid-title">{t('target.grid.title')}</h2>
      <p className="muted card-subtitle grid-subtitle">
        {t(`${periodText}.gridSubtitle`, { count: TARGET_PERIOD.gridCount })}
      </p>

      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${TARGET_PERIOD.gridColumns}, 1fr)` }}
      >
        {periods.map((period) => (
          <button
            key={period.key}
            type="button"
            className={`square square-${period.status}${period.key === selected.key ? ' square-selected' : ''}`}
            aria-label={describe(period)}
            onClick={() => setSelectedKey(period.key)}
            onMouseEnter={() => setSelectedKey(period.key)}
            onFocus={() => setSelectedKey(period.key)}
          />
        ))}
      </div>

      {/* Works as the tooltip: shows the numbers of the hovered or tapped period */}
      <p className="grid-detail" aria-live="polite">
        {describe(selected)}
      </p>

      <ul className="legend">
        {legend.map((item) => (
          <li key={item.status}>
            <span className={`square square-${item.status} legend-square`} aria-hidden="true" />
            {item.text}
          </li>
        ))}
      </ul>

      {finished.length > 0 && (
        <p className="muted grid-summary">
          {t(`${periodText}.gridSummary`, { count: finished.length, under: underCount })}
        </p>
      )}
    </section>
  )
}

export default TargetGrid
