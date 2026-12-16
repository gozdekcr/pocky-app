import { daysUntil } from './format.js'

// How many days a price pushes the savings goal back (CLAUDE.md, "Goal delay").
//
// daily saving needed = (goal target − saved amount) / days left until the target date
// delay days          = price / daily saving needed, rounded up
//
// The target date itself counts as 1 day left, so it still works on the last day.
//
// Returns one of:
//   { status: 'noGoal' }    there is no savings goal
//   { status: 'reached' }   the goal is already reached
//   { status: 'pastDue' }   the target date has passed
//   { status: 'ok', days, dailyNeeded, left, daysLeft }
export function getGoalDelay(price, goal) {
  if (goal === null) return { status: 'noGoal' }

  const left = goal.targetAmount - goal.savedAmount
  if (left <= 0) return { status: 'reached' }

  const daysToTarget = daysUntil(goal.targetDate)
  if (daysToTarget < 0) return { status: 'pastDue' }
  const daysLeft = Math.max(daysToTarget, 1)

  const dailyNeeded = left / daysLeft
  const days = price / dailyNeeded
  // Rounding to 6 decimals first stops tiny float errors (30.0000000001) from adding a day.
  return { status: 'ok', days: Math.ceil(Math.round(days * 1e6) / 1e6), dailyNeeded, left, daysLeft }
}
