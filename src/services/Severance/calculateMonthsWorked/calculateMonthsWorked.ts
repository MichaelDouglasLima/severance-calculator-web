function calculateMonthsWorked(entry: Date, exit: Date): number {
  let months =
    exit.getMonth() - entry.getMonth() +
    12 * (exit.getFullYear() - entry.getFullYear())

  if (entry.getDate() > 15) months -= 1
  if (exit.getDate() >= 15) months += 1

  return Math.max(months, 0)
}

export default calculateMonthsWorked