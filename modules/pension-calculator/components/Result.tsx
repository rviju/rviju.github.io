import { useState } from 'react';
import { calculateArrearsByFinancialYear } from '../dr-calculator';
import { downloadPensionReportPdf } from '../generate-pension-report-pdf';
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

function AmountRow({ label, value, locale }: { label: string; value: number; locale: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-gray-200 py-2">
      <dt className="min-w-0 flex-1 text-sm text-gray-600">{label}</dt>
      <dd className="shrink-0 text-right font-semibold text-gray-900">
        {formatCurrency(value, locale)}
      </dd>
    </div>
  );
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
  const [isPreparingReport, setIsPreparingReport] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const downloadReport = async () => {
    setDownloadError('');
    setIsPreparingReport(true);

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
      await downloadPensionReportPdf({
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
      });
    } catch (error) {
      console.error('Unable to generate the pension report PDF.', error);
      setDownloadError('The PDF could not be generated. Please try again.');
    } finally {
      setIsPreparingReport(false);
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

      <section
        className="rounded-lg border border-primary-300 bg-primary-50 p-5"
        aria-labelledby="report-download"
      >
        <h2 id="report-download" className="text-lg font-semibold text-gray-900">
          Get your detailed pension report
        </h2>
        <p className="mt-1 text-sm text-gray-700">
          The PDF includes your pension details, a before-and-after component comparison,
          provisional arrears, the year-wise arrears breakdown and chart, and the calculation
          assumptions and disclaimers. Download a copy to keep and review.
        </p>
        {downloadError && (
          <p className="mt-3 text-sm font-medium text-red-700" role="alert">
            {downloadError}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className="primary-button"
            onClick={downloadReport}
            disabled={isPreparingReport}
          >
            {isPreparingReport ? 'Preparing report...' : 'Download detailed PDF report'}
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

      <section className="grid gap-4 md:grid-cols-2" aria-label="Pension before and after revision">
        <div className="rounded-lg border border-gray-300 p-4">
          <h2 className="mb-1 text-lg font-semibold">Pension through December 2026</h2>
          <p className="mb-2 text-sm text-gray-600">Retirement period: {retirementYear}</p>
          <dl>
            <AmountRow
              label={isFamilyPension ? 'Present family pension' : 'Basic pension at retirement'}
              value={dec2026.basicPension}
              locale={locale}
            />
            <AmountRow
              label="Additional pension"
              value={dec2026.additionalPension ?? 0}
              locale={locale}
            />
            <AmountRow label="Dearness relief" value={dec2026.dearnessRelief} locale={locale} />
            <AmountRow label="Ex-gratia" value={dec2026.exGratia} locale={locale} />
            <AmountRow
              label="Additional ex-gratia"
              value={dec2026.additionalExgratia}
              locale={locale}
            />
            <AmountRow label="Gross pension" value={dec2026.grossPension} locale={locale} />
            <AmountRow label="Net pension" value={dec2026.netPension} locale={locale} />
          </dl>
        </div>
        <div className="rounded-lg border border-gray-300 p-4">
          <h2 className="mb-1 text-lg font-semibold">Projected pension from January 2027</h2>
          <p className="mb-2 text-sm text-gray-600">
            Monthly commutation: {formatCurrency(commutation, locale)}
          </p>
          <dl>
            <AmountRow
              label={isFamilyPension ? 'Revised family pension' : 'Revised basic pension'}
              value={jan2027.basicPension}
              locale={locale}
            />
            <AmountRow
              label="Additional pension as revised"
              value={jan2027.additionalPension ?? 0}
              locale={locale}
            />
            <AmountRow label="Dearness relief" value={jan2027.dearnessRelief} locale={locale} />
            <AmountRow label="Ex-gratia" value={jan2027.exGratia} locale={locale} />
            <AmountRow
              label="Additional ex-gratia"
              value={jan2027.additionalExgratia}
              locale={locale}
            />
            <AmountRow label="Gross pension" value={jan2027.grossPension} locale={locale} />
            <AmountRow label="Net pension" value={jan2027.netPension} locale={locale} />
          </dl>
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
    </article>
  );
}

export { Result };
