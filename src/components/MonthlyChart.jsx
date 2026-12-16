import { useTranslation } from 'react-i18next'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { CATEGORIES } from '../categories.js'
import { formatMonthShort, formatMonthYear, formatMoney } from '../format.js'
import { getMonthlyExpenses } from '../reports.js'
import Icon from './icons.jsx'

// Reports, year view: one bar per month, split into the category colors (same as the donut).
// Below the chart: which color is which category, and every month's total as text,
// so color is never the only signal.
function MonthlyChart({ transactions, year }) {
  const { t } = useTranslation()

  const months = getMonthlyExpenses(transactions, year)
  const data = months.map((entry) => ({ ...entry, label: formatMonthShort(entry.month) }))
  // Only the categories that have spending this year get a bar part and a legend item.
  const usedCategories = CATEGORIES.filter((category) => months.some((entry) => entry[category.key] !== null))
  const monthsWithSpending = months.filter((entry) => entry.total > 0)

  return (
    <section className="card monthly-card">
      <h2 className="card-title">
        <Icon name="reports" className="title-icon" />
        {t('reports.monthlyTitle')}
      </h2>

      {monthsWithSpending.length === 0 ? (
        <p className="muted">{t('reports.noSpending')}</p>
      ) : (
        <>
          {/* Hidden from screen readers: the list below says the same as text */}
          <div className="monthly-chart" aria-hidden="true">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
                <XAxis dataKey="label" interval={0} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                {/* Same order as the bar, top to bottom; text in the card colors (light and dark mode) */}
                <Tooltip
                  cursor={{ fill: 'var(--color-tab)' }}
                  formatter={(value, name) => [formatMoney(value), name]}
                  itemSorter={(item) => -CATEGORIES.findIndex((category) => category.key === item.dataKey)}
                  contentStyle={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 12,
                  }}
                  labelStyle={{ color: 'var(--color-text)', fontWeight: 700 }}
                  itemStyle={{ color: 'var(--color-text)' }}
                />
                {usedCategories.map((category) => (
                  <Bar
                    key={category.key}
                    dataKey={category.key}
                    name={t(`categories.${category.key}`)}
                    stackId="month"
                    fill={category.color}
                    stroke="var(--color-surface)"
                    strokeWidth={1}
                    maxBarSize={28}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>

          <ul className="monthly-legend">
            {usedCategories.map((category) => (
              <li key={category.key}>
                <span className="chip-dot" style={{ background: category.color }} aria-hidden="true" />
                {t(`categories.${category.key}`)}
              </li>
            ))}
          </ul>

          <ul className="chart-list monthly-list">
            {monthsWithSpending.map((entry) => (
              <li key={entry.month}>
                <span className="chart-list-name">{formatMonthYear(year, entry.month)}</span>
                <span className="chart-list-amount">{formatMoney(entry.total)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export default MonthlyChart
