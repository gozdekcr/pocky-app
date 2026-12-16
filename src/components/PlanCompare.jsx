import { useTranslation } from 'react-i18next'
import { formatMoney } from '../format.js'
import { getPlanTotal } from '../plans.js'
import Icon from './icons.jsx'

// Amounts in whole kuruş, so 0.1 + 0.2 style rounding never makes two equal amounts differ.
function toKurus(amount) {
  return Math.round(amount * 100)
}

// Simulator: the chosen plans side by side (2 or 3), as a table: one column per plan.
// The plan that leaves the most money gets a star and "Most left" in its column header,
// and a sentence under the table says the same in words (color is never the only signal).
function PlanCompare({ plans, net }) {
  const { t } = useTranslation()

  const rows = plans.map((plan) => {
    const total = getPlanTotal(plan)
    return { plan, total, left: net - total }
  })

  const most = Math.max(...rows.map((row) => toKurus(row.left)))
  const best = rows.filter((row) => toKurus(row.left) === most)
  const others = rows.filter((row) => toKurus(row.left) !== most)
  // The next best plan, to say how much more the best one leaves.
  const next = others.reduce((a, b) => (b.left > a.left ? b : a), others[0])

  function summary() {
    if (best.length === rows.length) return t('plans.compare.same')
    if (best.length > 1) {
      return t('plans.compare.tie', {
        names: best.map((row) => row.plan.name).join(', '),
        amount: formatMoney(best[0].left),
      })
    }
    return t('plans.compare.best', {
      name: best[0].plan.name,
      amount: formatMoney(best[0].left),
      other: next.plan.name,
      difference: formatMoney(best[0].left - next.left),
    })
  }

  return (
    <section className="card plan-compare">
      <h2 className="card-title">{t('plans.compare.title')}</h2>

      {/* Scrolls sideways inside the card on narrow screens, the page itself doesn't */}
      <div className="plan-compare-scroll">
        <table className="plan-compare-table">
          <thead>
            <tr>
              <td />
              {rows.map((row) => {
                const isBest = best.length < rows.length && best.includes(row)
                return (
                  <th key={row.plan.id} scope="col">
                    <span className="plan-compare-name">{row.plan.name}</span>
                    {isBest && (
                      <span className="plan-compare-best">
                        <Icon name="star" className="plan-compare-star" />
                        {t('plans.compare.mostLeft')}
                      </span>
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t('plans.compare.items')}</th>
              {rows.map((row) => (
                <td key={row.plan.id}>{t('plans.compare.itemCount', { count: row.plan.items.length })}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t('plans.total')}</th>
              {rows.map((row) => (
                <td key={row.plan.id}>{formatMoney(row.total)}</td>
              ))}
            </tr>
            <tr className="plan-compare-left">
              <th scope="row">{t('plans.left')}</th>
              {rows.map((row) => (
                <td key={row.plan.id}>{formatMoney(row.left)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <p className="plan-compare-summary">{summary()}</p>
    </section>
  )
}

export default PlanCompare
