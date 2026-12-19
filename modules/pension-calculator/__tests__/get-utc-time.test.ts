import { formatIstDateTime, parseUtcTimestamp } from '../get-utc-time';

describe('report generation timestamp', () => {
  it('uses the UTC API timestamp and converts it to IST', () => {
    const utcTimestamp = parseUtcTimestamp({
      dateTime: '2026-12-19T00:00:00.0000000',
      timeZone: 'UTC',
    });

    expect(formatIstDateTime(new Date(utcTimestamp))).toBe('19 December 2026 at 5:30 am IST');
  });

  it('rejects invalid UTC time responses', () => {
    expect(() => parseUtcTimestamp({ dateTime: '2026-12-19T00:00:00' })).toThrow(
      'The time service returned an invalid UTC timestamp.'
    );
    expect(() => parseUtcTimestamp({ dateTime: 'not-a-date', timeZone: 'UTC' })).toThrow(
      'The time service returned an invalid UTC timestamp.'
    );
  });
});
