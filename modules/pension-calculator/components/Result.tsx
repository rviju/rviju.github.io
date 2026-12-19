import { useState } from 'react';
import { calculateArrearsByFinancialYear } from '../dr-calculator';
import { downloadPensionReportPdf } from '../generate-pension-report-pdf';
import { getUtcTimestamp } from '../get-utc-time';
import {
  ArrearsBreakdown,
  Jan2027PensionResult,
  PensionPeriodResult,
  PensionReportInputs,
} from '../types';

function formatCurrency(value: number, locale: string) {
  return `₹ ${value.toLocaleString(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function previousMonth(value: string) {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 2, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

function Result({
  dec2026,
  jan2027,
  retirementYear,
  retirementYearIndex,
  commutation,
  isFamilyPension,
  arrears,
  arrearsBreakdown,
  reportInputs,
  transitionDate,
  locale,
  onRecalculate,
}: {
  jan2027: Jan2027PensionResult;
  retirementYear: string;
  retirementYearIndex: number;
  commutation: number;
  isFamilyPension: boolean;
  arrears: number;
  dec2026: PensionPeriodResult;
  arrearsBreakdown: ArrearsBreakdown | null;
  reportInputs: PensionReportInputs;
  transitionDate: string;
  locale: string;
  onRecalculate: () => void;
}) {
  const [isSyncingTime, setIsSyncingTime] = useState(false);
  const [timeError, setTimeError] = useState('');
  const [downloadError, setDownloadError] = useState('');

  const downloadReport = async () => {
    setDownloadError('');
    setTimeError('');
    setIsSyncingTime(true);

    let timestamp: number;
    let performanceTimestamp: number;
    try {
      try {
        timestamp = await getUtcTimestamp();
      } catch {
        await new Promise((resolve) => window.setTimeout(resolve, 2000));
        timestamp = await getUtcTimestamp();
      }
      performanceTimestamp = performance.now();
    } catch (error) {
      console.error('Unable to get the current UTC time.', error);
      setTimeError('Error');
      setIsSyncingTime(false);
      return;
    }

    try {
      const hasPost2019FamilyPension =
        isFamilyPension && reportInputs.familyPensionPeriod === 'after';
      const currentFamilyPension =
        reportInputs.familyPensionChanges[reportInputs.familyPensionChanges.length - 1]?.amount ??
        reportInputs.familyPensionStartingAmount;
      const arrearsByFinancialYear = calculateArrearsByFinancialYear(
        retirementYearIndex,
        isFamilyPension && !hasPost2019FamilyPension
          ? Number(currentFamilyPension)
          : Number(reportInputs.basicPension),
        isFamilyPension
          ? {
              startingAmount: Number(reportInputs.familyPensionStartingAmount),
              transitionDate: hasPost2019FamilyPension ? reportInputs.familyPensionDate : null,
              changes: reportInputs.familyPensionChanges.map((change) => ({
                effectiveDate: change.effectiveDate,
                amount: Number(change.amount),
              })),
            }
          : undefined,
        (!isFamilyPension || hasPost2019FamilyPension) &&
          reportInputs.additionalPensionChoice === 'yes'
          ? Number(reportInputs.additionalPension)
          : 0
      );
      downloadPensionReportPdf(
        {
          retirementYear,
          commutation,
          isFamilyPension,
          dec2026,
          jan2027,
          arrears,
          arrearsBreakdown,
          arrearsByFinancialYear,
          reportInputs,
          transitionDate,
        },
        new Date(timestamp + performance.now() - performanceTimestamp)
      );
    } catch (error) {
      console.error('Unable to generate the pension report PDF.', error);
      setDownloadError('The PDF could not be generated. Please try again.');
    } finally {
      setIsSyncingTime(false);
    }
  };

  return (
    <article className="space-y-5">
      <header className="border-b border-gray-300 pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Pension Revision and Arrears Summary
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Retirement period: {retirementYear} · Calculation through December 2026
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2" aria-label="Pension before and after revision">
        <div className="rounded-lg border border-gray-300 p-4">
          <h2 className="text-lg font-semibold">Before revision</h2>
          <p className="mt-1 text-sm text-gray-600">Monthly pension through December 2026</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {formatCurrency(dec2026.basicPension, locale)}
          </p>
          {!isFamilyPension && (dec2026.additionalPension ?? 0) > 0 && (
            <p className="mt-2 text-sm text-gray-600">
              Additional pension as on December:{' '}
              {formatCurrency(dec2026.additionalPension ?? 0, locale)}
            </p>
          )}
        </div>
        <div className="rounded-lg border border-gray-300 p-4">
          <h2 className="text-lg font-semibold">After revision</h2>
          <p className="mt-1 text-sm text-gray-600">Revised monthly pension from January 2027</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {formatCurrency(jan2027.basicPension, locale)}
          </p>
          {!isFamilyPension && (jan2027.additionalPension ?? 0) > 0 && (
            <p className="mt-2 text-sm text-gray-600">
              Additional pension as on January:{' '}
              {formatCurrency(jan2027.additionalPension ?? 0, locale)}
            </p>
          )}
        </div>
      </section>

      <section className="rounded-lg border border-gray-300 p-4" aria-labelledby="arrears-summary">
        <h2 id="arrears-summary" className="text-lg font-semibold">
          Arrears
        </h2>
        <p className="mt-1 text-2xl font-bold text-gray-900">
          Total provisional arrears through December 2026: {formatCurrency(arrears, locale)}
        </p>
        {arrearsBreakdown && (
          <dl className="mt-4 grid gap-3 border-t border-gray-200 pt-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-gray-600">
                Before family pension (through {formatMonth(previousMonth(transitionDate))})
              </dt>
              <dd className="font-semibold text-gray-900">
                {formatCurrency(arrearsBreakdown.beforeFamilyPension, locale)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">
                After family pension (from {formatMonth(transitionDate)})
              </dt>
              <dd className="font-semibold text-gray-900">
                {formatCurrency(arrearsBreakdown.afterFamilyPension, locale)}
              </dd>
            </div>
          </dl>
        )}
        <p className="mt-2 text-sm text-gray-600">
          Disclaimer: Arrear calculation for the entire arrears period is based on certain
          assumptions and prepared on a best-efforts basis for information purposes only. The actual
          amount may vary based on IBA/bank guidelines and circulars. In case of any difference or
          discrepancy, users should follow the official bank circulars and calculations.
        </p>
      </section>

      <section className="rounded-lg border border-gray-300 bg-gray-50 p-5 text-center">
        <h2 className="text-lg font-semibold text-gray-900">Need the year-wise breakdown?</h2>
        <p className="mt-1 text-sm text-gray-600">
          Download the detailed report for the year-wise split and calculation details.
        </p>
        {timeError && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm text-red-700">
            <p role="alert">{timeError}</p>
            <button
              type="button"
              className="font-semibold underline"
              onClick={downloadReport}
              disabled={isSyncingTime}
            >
              Retry
            </button>
          </div>
        )}
        {downloadError && (
          <p className="mt-3 text-sm font-medium text-red-700" role="alert">
            {downloadError}
          </p>
        )}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="primary-button"
            onClick={downloadReport}
            disabled={isSyncingTime}
          >
            {isSyncingTime ? 'Preparing report...' : 'Download detailed PDF report'}
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-gray-400 bg-white px-5 py-3 font-semibold text-gray-800 shadow-sm transition-colors hover:bg-gray-100"
            onClick={onRecalculate}
          >
            Recalculate
          </button>
        </div>
      </section>
    </article>
  );
}

export { Result };
