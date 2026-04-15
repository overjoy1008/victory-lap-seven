export function diffUtcDays(laterDate: Date, earlierDate: Date) {
  return Math.round((laterDate.getTime() - earlierDate.getTime()) / (1000 * 60 * 60 * 24));
}

export function getTimelinePositionPercent(currentDate: Date, startDate: Date, endDate: Date) {
  const totalDays = Math.max(1, diffUtcDays(endDate, startDate));
  const elapsedDays = Math.min(Math.max(diffUtcDays(currentDate, startDate), 0), totalDays);

  return Math.round((elapsedDays / totalDays) * 100);
}

export function formatDDay(endDate: Date, today: Date) {
  const daysLeft = diffUtcDays(endDate, today);

  if (daysLeft === 0) {
    return "D-Day";
  }

  if (daysLeft > 0) {
    return `D-${daysLeft}`;
  }

  return `D+${Math.abs(daysLeft)}`;
}
