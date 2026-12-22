import { formatPensionCalculatorLastUpdatedDate } from '../config';

describe('pension calculator update date', () => {
  it('formats the configured last-updated date for the calculator page and report', () => {
    expect(formatPensionCalculatorLastUpdatedDate()).toBe('22 Dec 2026');
    expect(formatPensionCalculatorLastUpdatedDate('long')).toBe('22 December 2026');
  });
});
