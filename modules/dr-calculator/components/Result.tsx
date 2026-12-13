import { Jan2027PensionResult, PensionPeriodResult } from '../types';

function formatCurrency(value: number, locale: string) {
  return `₹ ${value.toLocaleString(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

function AmountRow({ label, value, locale }: { label: string; value: number; locale: string }) {
  return (
    <div className="flex items-start justify-between gap-3 py-3">
      <dt className="min-w-0 flex-1 text-gray-600 dark:text-gray-300">{label}</dt>
      <dd className="shrink-0 text-right font-semibold">{formatCurrency(value, locale)}</dd>
    </div>
  );
}

function Result({
  basicPension,
  dec2026,
  jan2027,
  retirementYear,
  commutation,
  locale,
}: {
  basicPension: string;
  dec2026: PensionPeriodResult;
  jan2027: Jan2027PensionResult;
  retirementYear: string;
  commutation: number;
  locale: string;
}) {
  return (
    <div className="space-y-4">
      <section
        className="rounded-lg border border-blue-300 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950"
        aria-label="Basic pension effective January 2027"
      >
        <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Basic Pension effective Jan 2027
        </h2>
        <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
          {formatCurrency(jan2027.basicPension, locale)}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="min-w-0 rounded-lg border border-gray-300 p-4 dark:border-gray-600">
          <h2 className="mb-1 text-lg font-semibold">Pension through Dec 2026</h2>
          <p className="mb-2 text-sm text-gray-600 dark:text-gray-300">
            Retirement period: {retirementYear}
          </p>
          <dl className="divide-y divide-gray-200 dark:divide-gray-700">
            <div className="flex items-start justify-between gap-3 py-3">
              <dt className="min-w-0 flex-1 text-gray-600 dark:text-gray-300">
                Basic Pension at the time of retirement
              </dt>
              <dd className="shrink-0 text-right font-semibold">₹ {basicPension}</dd>
            </div>
            <AmountRow label="Dearness Relief" value={dec2026.dearnessRelief} locale={locale} />
            <AmountRow
              label="Additional ex-gratia"
              value={dec2026.additionalExgratia}
              locale={locale}
            />
            <AmountRow label="Gross Pension" value={dec2026.grossPension} locale={locale} />
            <AmountRow label="Net Pension" value={dec2026.netPension} locale={locale} />
          </dl>
        </section>

        <section className="min-w-0 rounded-lg border border-gray-300 p-4 dark:border-gray-600">
          <h2 className="mb-1 text-lg font-semibold">Projected pension (Jan 2027)</h2>
          <p className="mb-2 text-sm text-gray-600 dark:text-gray-300">
            Commuted portion: {formatCurrency(commutation, locale)}
          </p>
          <dl className="divide-y divide-gray-200 dark:divide-gray-700">
            <AmountRow label="Dearness Relief" value={jan2027.dearnessRelief} locale={locale} />
            <AmountRow label="Gross Pension" value={jan2027.grossPension} locale={locale} />
            <AmountRow label="Net Pension" value={jan2027.netPension} locale={locale} />
          </dl>
        </section>
      </div>
    </div>
  );
}

export { Result };
