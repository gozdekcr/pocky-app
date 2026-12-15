// How many days an expense pushes the savings goal back (CLAUDE.md, "Goal delay").
//
// delay days = expense / (monthly saving / 30), rounded up.
// "Monthly saving" is this month's net (income − expenses), taken BEFORE the expense
// is added, so the answer is the same before buying ("What if I buy it?") and after.
//
// Returns null when the monthly saving is 0 or less: then there is no saving speed
// to compare with, and the screen shows a message instead of a number.
export function getDelayDays(amount, monthlySaving) {
  if (!(monthlySaving > 0)) return null
  const days = amount / (monthlySaving / 30)
  // Rounding to 6 decimals first stops tiny float errors (30.0000000001) from adding a day.
  return Math.ceil(Math.round(days * 1e6) / 1e6)
}
