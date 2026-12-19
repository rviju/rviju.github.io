const timeApiUrl = 'https://timeapi.io/api/Time/current/zone?timeZone=UTC';

function parseUtcTimestamp(payload: unknown) {
  if (typeof payload !== 'object' || payload === null) {
    throw new Error('The time service returned an invalid UTC timestamp.');
  }

  const dateTime = Reflect.get(payload, 'dateTime');
  const timeZone = Reflect.get(payload, 'timeZone');
  if (typeof dateTime !== 'string' || timeZone !== 'UTC') {
    throw new Error('The time service returned an invalid UTC timestamp.');
  }

  const timestamp = Date.parse(`${dateTime}Z`);
  if (!Number.isFinite(timestamp)) {
    throw new Error('The time service returned an invalid UTC timestamp.');
  }
  return timestamp;
}

function formatIstDateTime(date: Date) {
  const generatedDate = date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
  const generatedTime = date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  });
  return `${generatedDate} at ${generatedTime} IST`;
}

async function getUtcTimestamp() {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(timeApiUrl, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`The time service returned HTTP ${response.status}.`);
    }
    return parseUtcTimestamp(await response.json());
  } finally {
    window.clearTimeout(timeout);
  }
}

export { formatIstDateTime, getUtcTimestamp, parseUtcTimestamp };
