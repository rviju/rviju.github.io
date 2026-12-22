const PENSION_CALCULATOR_LAST_UPDATED = '2026-12-22';

function getPensionCalculatorLastUpdatedDate() {
  return new Date(`${PENSION_CALCULATOR_LAST_UPDATED}T00:00:00.000Z`);
}

function formatPensionCalculatorLastUpdatedDate(month: 'short' | 'long' = 'short') {
  const dateParts = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(getPensionCalculatorLastUpdatedDate());
  const day = dateParts.find((part) => part.type === 'day')?.value;
  const monthName = dateParts.find((part) => part.type === 'month')?.value;
  const year = dateParts.find((part) => part.type === 'year')?.value;
  if (!day || !monthName || !year) {
    throw new Error('Unable to format the pension calculator update date.');
  }
  return `${day} ${monthName} ${year}`;
}

export {
  formatPensionCalculatorLastUpdatedDate,
  getPensionCalculatorLastUpdatedDate,
  PENSION_CALCULATOR_LAST_UPDATED,
};
