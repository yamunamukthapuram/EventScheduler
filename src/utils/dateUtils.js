import { startOfMonth, endOfMonth, startOfWeek, addDays } from "date-fns";

export function getMonthMatrix(date) {
  const startMonth = startOfMonth(date);
  const endMonth = endOfMonth(date);
  const startDate = startOfWeek(startMonth);
  const weeks = [];

  let current = startDate;
  while (weeks.length < 6) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      week.push(current);
      current = addDays(current, 1);
    }
    weeks.push(week);
  }
  return weeks;
}
