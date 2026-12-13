import { ArrearsBreakdown, Jan2027PensionResult, PensionPeriodResult } from '../types';

function formatCurrency(value: number, locale: string) {
  return `₹ ${value.toLocaleString(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

function AmountRow({ label, value, locale }: { label: string; value: number; locale: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <dt className="min-w-0 flex-1 text-gray-600 dark:text-gray-300">{label}</dt>
      <dd className="shrink-0 text-right font-semibold">{formatCurrency(value, locale)}</dd>
    </div>
  );
}

function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function Result({
  pensionAmount,
  pensionLabel,
  dec2026,
  jan2027,
  retirementYear,
  commutation,
  arrears,
  arrearsBreakdown,
  transitionDate,
  locale,
}: {
  pensionAmount: string;
  pensionLabel: string;
  dec2026: PensionPeriodResult;
  jan2027: Jan2027PensionResult;
  retirementYear: string;
  commutation: number;
  arrears: number;
  arrearsBreakdown: ArrearsBreakdown | null;
  transitionDate: string;
  locale: string;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="min-w-0 rounded-lg border border-gray-300 p-4 dark:border-gray-600">
          <h2 className="mb-1 text-lg font-semibold">Pension through Dec 2026</h2>
          <p className="mb-2 text-sm text-gray-600 dark:text-gray-300">
            Retirement period: {retirementYear}
          </p>
          <dl className="divide-y divide-gray-200 dark:divide-gray-700">
            <AmountRow label={pensionLabel} value={Number(pensionAmount)} locale={locale} />
            <AmountRow label="Dearness Relief" value={dec2026.dearnessRelief} locale={locale} />
            <AmountRow label="Ex-gratia" value={dec2026.exGratia} locale={locale} />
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
            <AmountRow
              label={
                arrearsBreakdown
                  ? 'Revised family pension as of 2027'
                  : 'Revised basic pension as of 2027'
              }
              value={jan2027.basicPension}
              locale={locale}
            />
            <AmountRow label="Dearness Relief" value={jan2027.dearnessRelief} locale={locale} />
            <AmountRow label="Ex-gratia" value={jan2027.exGratia} locale={locale} />
            <AmountRow
              label="Additional ex-gratia"
              value={jan2027.additionalExgratia}
              locale={locale}
            />
            <AmountRow label="Gross Pension" value={jan2027.grossPension} locale={locale} />
            <AmountRow label="Net Pension" value={jan2027.netPension} locale={locale} />
          </dl>
        </section>
      </div>
      <section
        className="rounded-lg border border-blue-300 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900"
        aria-label="Provisional pension arrears"
      >
        <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Provisional pension arrears through Dec 2026
        </h2>
        {arrearsBreakdown && (
          <dl className="mt-2 divide-y divide-blue-200 dark:divide-blue-800">
            <AmountRow
              label={`Basic pension arrears (March 2019 – ${formatMonth(
                transitionDatePrev(transitionDate)
              )})`}
              value={arrearsBreakdown.beforeFamilyPension}
              locale={locale}
            />
            <AmountRow
              label={`Family pension arrears (${formatMonth(transitionDate)} – December 2026)`}
              value={arrearsBreakdown.afterFamilyPension}
              locale={locale}
            />
          </dl>
        )}
        <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
          {arrearsBreakdown && <span className="mr-2 text-sm font-medium">Total:</span>}
          {formatCurrency(arrears, locale)}
        </p>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
          This is a provisional figure calculated up to December 2026 based on the Supreme Court
          judgment.
        </p>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          Disclaimer: Arrear calculation for the entire arrears period is based on certain
          assumptions and prepared on a best-efforts basis for information purposes only. The actual
          amount may vary based on IBA/bank guidelines and circulars. For retirees before November
          2002, the arrears amount may differ because, for convenience, 100% DR neutralization is
          applied from 1 November 2022 instead of 1 October 2023 when calculating DR already paid.
          In case of any difference or discrepancy, users should follow the official bank circulars
          and calculations.
        </p>
      </section>
    </div>
  );
}

function transitionDatePrev(value: string) {
  const [year, month] = value.split('-').map(Number);
  const previousMonth = new Date(Date.UTC(year, month - 2, 1));
  return `${previousMonth.getUTCFullYear()}-${String(previousMonth.getUTCMonth() + 1).padStart(
    2,
    '0'
  )}`;
}

export { Result };
