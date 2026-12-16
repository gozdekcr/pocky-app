import { useTranslation } from 'react-i18next'
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORIES } from '../categories.js'
import { formatMoney } from '../format.js'
import Icon from './icons.jsx'

// Donut chart of expenses by category, with the total in the middle.
// Home shows this month; Reports passes its own title and empty text for the chosen month or year.
function SpendingChart({ expenses, title, emptyText }) {
  const { t } = useTranslation()

  // One entry per category that has spending, in the fixed category order.
  const data = CATEGORIES.map((category) => ({
    key: category.key,
    name: t(`categories.${category.key}`),
    value: expenses
      .filter((item) => item.category === category.key)
      .reduce((total, item) => total + item.amount, 0),
    fill: category.color,
  })).filter((entry) => entry.value > 0)

  const total = data.reduce((sum, entry) => sum + entry.value, 0)

  return (
    <section className="card spend-card">
      <h2 className="card-title">
        <Icon name="chart" className="title-icon" />
        {title ?? t('chart.title')}
      </h2>

      {data.length === 0 ? (
        <p className="muted">{emptyText ?? t('chart.empty')}</p>
      ) : (
        <div className="chart-layout">
          <div className="chart">
            {/* The total in the hole of the donut; the list below says the same as text */}
            <p className="chart-total" aria-hidden="true">
              {formatMoney(total)}
            </p>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="62%"
                  outerRadius="95%"
                  stroke="var(--color-surface)"
                  strokeWidth={2}
                />
                <Tooltip formatter={(value, name) => [formatMoney(value), name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* The list repeats the chart as text, so color is not the only signal */}
          <ul className="chart-list">
            {data.map((entry) => (
              <li key={entry.key}>
                <span className="chip-dot" style={{ background: entry.fill }} aria-hidden="true" />
                <span className="chart-list-name">{entry.name}</span>
                <span className="chart-list-amount">{formatMoney(entry.value)}</span>
                <span className="muted chart-list-percent">
                  {t('percent', { value: Math.round((entry.value / total) * 100) })}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default SpendingChart
