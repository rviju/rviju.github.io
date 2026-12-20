import { formatPensionCalculatorLastUpdatedDate } from '../config';

describe('pension calculator update date', () => {
  it('formats the configured last-updated date for the calculator page and report', () => {
    expect(formatPensionCalculatorLastUpdatedDate()).toBe('20 Dec 2026');
    expect(formatPensionCalculatorLastUpdatedDate('long')).toBe('20 December 2026');
  });
});
