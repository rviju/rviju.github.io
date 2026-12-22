import Big from 'big.js';
import {
  DrTableRowType,
  FamilyPensionArrearsInputs,
  FinancialYearArrears,
  PensionPeriodResult,
} from './types';

/**
 * Legacy public API dateIndex values are stable numeric identifiers for BPS
 * retirement cohorts. Keep these values unchanged for caller compatibility.
 */
const BPS = {
  FIFTH_BPS: 1,
  SIXTH_BPS: 2,
  SEVENTH_BPS: 3,
  EIGHTH_BPS: 4,
  NINTH_BPS: 5,
  TENTH_BPS: 6,
  ELEVENTH_BPS: 7,
  TWELFTH_BPS: 8,
} as const;

type BpsDateIndex = typeof BPS[keyof typeof BPS];

const MONTHS_PER_YEAR = 12;
const CPI_SLAB_STEP = 4;
const PERCENTAGE_DIVISOR = 100;
const EX_GRATIA_ROUNDING_UNIT = 100;
const INCLUSIVE_MONTH_ADJUSTMENT = 1;
const MAX_PENSION_SLAB = 1_00_00_000;
const OCT_2023_NEUTRALIZATION_START = toMonthIndex(2023, 10);
const DEC_2026_MONTH = toMonthIndex(2026, 12);
const YEAR_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

const DR_RATE_DEC_2026 = 0.2783;

function toMonthIndex(year: number, month: number): number {
  return year * MONTHS_PER_YEAR + month - 1;
}

function isBpsDateIndex(dateIndex: number): dateIndex is BpsDateIndex {
  return Object.values(BPS).includes(dateIndex as BpsDateIndex);
}

function getBpsArrayIndex(dateIndex: number): number {
  if (!isBpsDateIndex(dateIndex)) {
    throw new RangeError(`Unsupported retirement period: ${getRetirementPeriodLabel(dateIndex)}`);
  }
  return dateIndex - BPS.FIFTH_BPS;
}

function assertNonNegativeAmount(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative finite number: ${value}`);
  }
}

class DrTableRow implements DrTableRowType {
  // Retirement/BPS cohort key; see retirementPeriodByDateIndex below.
  public dateIndex: BpsDateIndex;
  public upTo: number;
  public baseIndex: number;
  public factor: number;
  public exGratia: number;

  constructor(
    dateIndex: BpsDateIndex,
    upTo: number,
    baseIndex: number,
    factor: number,
    exGratia: number
  ) {
    this.dateIndex = dateIndex;
    this.upTo = upTo;
    this.baseIndex = baseIndex;
    this.factor = factor;
    this.exGratia = exGratia;
  }
}

/**
 * Retirement-period index used by the legacy public API is a BPS group, not a
 * CPI period. Keep this mapping beside the DR schedules so callers and future
 * maintainers can see exactly what dateIndex 1..8 means.
 *
 * 1 = 5th BPS (pre-1 Nov 1992; older tables sometimes show 1 Jul 1993 as the
 *     alternate cut-off for the merged retirement categories)
 * 2 = 6th BPS (1 Nov 1992-31 Mar 1998)
 * 3 = 7th BPS (1 Apr 1998-31 Oct 2002)
 * 4 = 8th BPS (1 Nov 2002-31 Oct 2007)
 * 5 = 9th BPS (1 Nov 2007-31 Oct 2012)
 * 6 = 10th BPS (1 Nov 2012-31 Oct 2017)
 * 7 = 11th BPS (1 Nov 2017-31 Oct 2022)
 * 8 = 12th BPS (on/after 1 Nov 2022)
 *
 * The first three groups are the pre-November-2002 cohorts covered by the
 * historical tapered schedule and the October-2023 neutralisation change.
 */
const retirementPeriodByDateIndex: Record<
  BpsDateIndex,
  { bps: string; retirementWindow: string }
> = {
  [BPS.FIFTH_BPS]: { bps: '5th BPS', retirementWindow: 'Before 01-Nov-1992' },
  [BPS.SIXTH_BPS]: { bps: '6th BPS', retirementWindow: '01-Nov-1992 to 31-Mar-1998' },
  [BPS.SEVENTH_BPS]: { bps: '7th BPS', retirementWindow: '01-Apr-1998 to 31-Oct-2002' },
  [BPS.EIGHTH_BPS]: { bps: '8th BPS', retirementWindow: '01-Nov-2002 to 31-Oct-2007' },
  [BPS.NINTH_BPS]: { bps: '9th BPS', retirementWindow: '01-Nov-2007 to 31-Oct-2012' },
  [BPS.TENTH_BPS]: { bps: '10th BPS', retirementWindow: '01-Nov-2012 to 31-Oct-2017' },
  [BPS.ELEVENTH_BPS]: { bps: '11th BPS', retirementWindow: '01-Nov-2017 to 31-Oct-2022' },
  [BPS.TWELFTH_BPS]: { bps: '12th BPS', retirementWindow: 'On or after 01-Nov-2022' },
};

function getRetirementPeriodLabel(dateIndex: number) {
  if (!isBpsDateIndex(dateIndex)) return `dateIndex ${dateIndex}`;
  const period = retirementPeriodByDateIndex[dateIndex];
  return `${period.bps} (${period.retirementWindow})`;
}

/**
 * DR schedule used from Oct-2023 onward. For 5th-7th BPS (dateIndex 1-3),
 * these are the uniform lowest-slab factors mandated by 100% neutralisation.
 * For 8th-11th BPS (dateIndex 4-7), these are their ordinary single-rate DR
 * factors; those cohorts are not covered by the pre-November-2002 change.
 *
 * 12th BPS is intentionally absent: its post-October-2023 DR is calculated
 * using the flat published rate in calculateDec2026Pension, not a slab row.
 * The dateIndex-to-BPS mapping is defined once in BPS and
 * retirementPeriodByDateIndex above.
 */
const neutralizedDrSlabSchedule: Array<DrTableRow> = [
  new DrTableRow(BPS.FIFTH_BPS, 1250, 600, 0.67, 800),
  new DrTableRow(BPS.FIFTH_BPS, 2000, 600, 0.67, 450),
  new DrTableRow(BPS.FIFTH_BPS, 2130, 600, 0.67, 0),
  new DrTableRow(BPS.FIFTH_BPS, MAX_PENSION_SLAB, 600, 0.67, 0),
  new DrTableRow(BPS.SIXTH_BPS, 2400, 1148, 0.35, 800),
  new DrTableRow(BPS.SIXTH_BPS, 3850, 1148, 0.35, 450),
  new DrTableRow(BPS.SIXTH_BPS, 4100, 1148, 0.35, 0),
  new DrTableRow(BPS.SIXTH_BPS, MAX_PENSION_SLAB, 1148, 0.35, 0),
  new DrTableRow(BPS.SEVENTH_BPS, 3550, 1684, 0.24, 800),
  new DrTableRow(BPS.SEVENTH_BPS, 5650, 1684, 0.24, 450),
  new DrTableRow(BPS.SEVENTH_BPS, 6010, 1684, 0.24, 0),
  new DrTableRow(BPS.SEVENTH_BPS, MAX_PENSION_SLAB, 1684, 0.24, 0),
  new DrTableRow(BPS.EIGHTH_BPS, MAX_PENSION_SLAB, 2288, 0.18, 0),
  new DrTableRow(BPS.NINTH_BPS, MAX_PENSION_SLAB, 2836, 0.15, 0),
  new DrTableRow(BPS.TENTH_BPS, MAX_PENSION_SLAB, 4440, 0.1, 0),
  new DrTableRow(BPS.ELEVENTH_BPS, MAX_PENSION_SLAB, 6352, 0.07, 0),
];

/**
 * Tapered DR schedule: the pre-100%-neutralisation rates for the pension slabs.
 * This is NOT a schedule that starts after October 2022. It is the old,
 * retirement-category-specific DR structure that applied before 1-Oct-2023.
 *
 * It is used for two purposes:
 *  1. Reconstruct the DR actually drawn from March 2019 through September 2023.
 *  2. Provide the October-2022 tapered-DR baseline used by the existing
 *     March-2024 additional-ex-gratia formula.
 *
 * Slab ceilings and taper factors are transcribed from the user's workbook /
 * Appendix-II framework.
 */
const preNeutralizationTaperedDrSlabSchedule: Array<DrTableRow> = [
  new DrTableRow(BPS.FIFTH_BPS, 1250, 600, 0.67, 0),
  new DrTableRow(BPS.FIFTH_BPS, 2000, 600, 0.55, 0),
  new DrTableRow(BPS.FIFTH_BPS, 2130, 600, 0.33, 0),
  new DrTableRow(BPS.FIFTH_BPS, MAX_PENSION_SLAB, 600, 0.17, 0),
  new DrTableRow(BPS.SIXTH_BPS, 2400, 1148, 0.35, 0),
  new DrTableRow(BPS.SIXTH_BPS, 3850, 1148, 0.29, 0),
  new DrTableRow(BPS.SIXTH_BPS, 4100, 1148, 0.17, 0),
  new DrTableRow(BPS.SIXTH_BPS, MAX_PENSION_SLAB, 1148, 0.09, 0),
  new DrTableRow(BPS.SEVENTH_BPS, 3550, 1684, 0.24, 0),
  new DrTableRow(BPS.SEVENTH_BPS, 5650, 1684, 0.2, 0),
  new DrTableRow(BPS.SEVENTH_BPS, 6010, 1684, 0.12, 0),
  new DrTableRow(BPS.SEVENTH_BPS, MAX_PENSION_SLAB, 1684, 0.06, 0),
  new DrTableRow(BPS.EIGHTH_BPS, MAX_PENSION_SLAB, 2288, 0.18, 0),
  new DrTableRow(BPS.NINTH_BPS, MAX_PENSION_SLAB, 2836, 0.15, 0),
  new DrTableRow(BPS.TENTH_BPS, MAX_PENSION_SLAB, 4440, 0.1, 0),
  new DrTableRow(BPS.ELEVENTH_BPS, MAX_PENSION_SLAB, 6352, 0.07, 0),
];
// Additional ex-gratia multipliers retained from the existing March-2024 calculation.
const exGratiaFactorMar2024 = [0.17, 0.15, 0.12, 0.07, 0.05, 0.03, 0.02];

// Pension revision multipliers retained from the original calculator.
// These are separate from CPI/DR rates and are applied to the original basic pension.
// Their underlying pension-revision circulars were not independently re-validated
// as part of this refactor; preserve the existing values unless the source schedule changes.
const pensionRevisionFactorJan2027 = [28.82, 13.66, 8.43, 5.62, 4.1, 2.33, 1.43, 1];
const pensionRevisionFactorMar2019 = [20.15, 9.55, 5.9, 3.93, 2.87, 1.63, 1, 0];

function calculateDrPercentage(
  drInfo: DrTableRow,
  averageCPI: number,
  roundingMode: number = Big.roundDown
) {
  const avg = Big(averageCPI);
  // Historical workbook tabs floor the slab count. Post-neutralisation IBA
  // schedules publish the slab count rounded to the nearest whole number.
  const numberOfSlabs = Big(
    avg.minus(drInfo.baseIndex).div(CPI_SLAB_STEP).toFixed(0, roundingMode)
  );
  const result = numberOfSlabs.mul(drInfo.factor).toFixed(2, Big.round);
  return result;
}

function calculateDrDec2026Impl(
  filteredRecords: DrTableRow[],
  basicPension: number,
  averageCPI: number
) {
  const numberOfRecords = filteredRecords.length;
  if (numberOfRecords === 0) {
    throw new RangeError('No DR schedule found');
  }
  if (numberOfRecords === 1) {
    const pension = Big(basicPension);
    const dr = pension
      .mul(calculateDrPercentage(filteredRecords[0], averageCPI, Big.round))
      .div(PERCENTAGE_DIVISOR);
    return { dr, exGratia: filteredRecords[0].exGratia };
  } else {
    let index = 0;
    let dr = Big(0);

    // The last slab is open-ended, so the index never passes it.
    while (index < numberOfRecords - 1 && filteredRecords[index].upTo < basicPension) {
      index++;
    }
    const num = Big(basicPension);
    const drValue = num
      .mul(calculateDrPercentage(filteredRecords[index], averageCPI, Big.round))
      .div(PERCENTAGE_DIVISOR);
    dr = dr.plus(drValue);
    const exGratia = filteredRecords[index].exGratia;
    return { dr, exGratia };
  }
}

function calculateTaperedDrImpl(
  filteredRecords: DrTableRow[],
  basicPension: number,
  averageCPI: number,
  roundingMode: number = Big.roundDown
) {
  const numberOfRecords = filteredRecords.length;
  if (numberOfRecords === 0) {
    throw new RangeError('No DR schedule found');
  }
  if (numberOfRecords === 1) {
    const pension = Big(basicPension);
    return {
      dr: pension
        .mul(calculateDrPercentage(filteredRecords[0], averageCPI, roundingMode))
        .div(PERCENTAGE_DIVISOR),
    };
  } else {
    let index = 0;
    let dr = Big(0);
    let lastTo = 0;
    // The last slab is open-ended, so the index never passes it.
    while (index < numberOfRecords - 1 && filteredRecords[index].upTo < basicPension) {
      const num = Big(filteredRecords[index].upTo);
      const drValue = num
        .minus(lastTo)
        .mul(calculateDrPercentage(filteredRecords[index], averageCPI, roundingMode))
        .div(PERCENTAGE_DIVISOR);
      dr = dr.plus(drValue);
      lastTo = filteredRecords[index].upTo;
      index++;
    }
    const num = Big(basicPension);
    const drValue = num
      .minus(lastTo)
      .mul(calculateDrPercentage(filteredRecords[index], averageCPI, roundingMode))
      .div(PERCENTAGE_DIVISOR);
    dr = dr.plus(drValue);
    return { dr };
  }
}

function calculateCurrentNeutralizedDr(dateIndex: number, basicPension: number) {
  const avgIndex = getAverageCPIForMonth(dec2026Month);
  const filteredRecords = neutralizedDrSlabSchedule.filter((val) => val.dateIndex === dateIndex);
  return calculateDrDec2026Impl(filteredRecords, basicPension, avgIndex);
}

function calculateAdditionalExgratiaBaselineDr(dateIndex: number, basicPension: number) {
  const avgIndex = getAverageCPIForMonth(toMonthIndex(2022, 10)); // Oct-2022 falls in the Aug-2022-Jan-2023 IBA/workbook period (8456).
  const filteredRecords = preNeutralizationTaperedDrSlabSchedule.filter(
    (val) => val.dateIndex === dateIndex
  );
  return calculateTaperedDrImpl(filteredRecords, basicPension, avgIndex);
}

function calculateDec2026Pension(
  dateIndex: number,
  basicPension: number,
  commutation: number,
  additionalPension = 0
): PensionPeriodResult {
  if (!isBpsDateIndex(dateIndex)) {
    throw new RangeError(`Unsupported retirement period: dateIndex ${dateIndex}`);
  }
  assertNonNegativeAmount(basicPension, 'Basic pension');
  assertNonNegativeAmount(commutation, 'Commutation');
  assertNonNegativeAmount(additionalPension, 'Additional pension');

  let dr: string;
  let exGratia: number;
  let additionalExgratia: number;

  if (dateIndex < BPS.TWELFTH_BPS) {
    const dec2026Dr = calculateCurrentNeutralizedDr(dateIndex, basicPension);
    // Historical Oct-2022 DR is retained only as the baseline for additional ex-gratia.
    const oct2022Dr = calculateAdditionalExgratiaBaselineDr(dateIndex, basicPension);
    const exGratiaFactorMar2024BasedOnDateIndex =
      exGratiaFactorMar2024[getBpsArrayIndex(dateIndex)];
    dr = dec2026Dr.dr.toFixed(2, Big.roundDown);
    exGratia = dec2026Dr.exGratia;
    additionalExgratia =
      Math.round(
        Big(basicPension).plus(oct2022Dr.dr).mul(exGratiaFactorMar2024BasedOnDateIndex).toNumber() /
          PERCENTAGE_DIVISOR
      ) * EX_GRATIA_ROUNDING_UNIT;
  } else {
    dr = Big(basicPension).mul(DR_RATE_DEC_2026).toFixed(2, Big.roundDown);
    exGratia = 0;
    additionalExgratia = 0;
  }

  const dearnessRelief = parseFloat(dr);
  const grossPension =
    dearnessRelief + basicPension + additionalPension + exGratia + additionalExgratia;

  return {
    basicPension,
    ...(additionalPension > 0 ? { additionalPension } : {}),
    dearnessRelief,
    exGratia,
    grossPension,
    netPension: grossPension - commutation,
    additionalExgratia,
  };
}

function calculateJan2027Pension(
  dateIndex: number,
  basicPension: number,
  commutation: number,
  additionalPension = 0
): PensionPeriodResult {
  const revisionFactor = pensionRevisionFactorJan2027[getBpsArrayIndex(dateIndex)];
  if (revisionFactor === undefined) {
    throw new RangeError(`Unsupported retirement period: ${getRetirementPeriodLabel(dateIndex)}`);
  }
  assertNonNegativeAmount(basicPension, 'Basic pension');
  assertNonNegativeAmount(commutation, 'Commutation');
  assertNonNegativeAmount(additionalPension, 'Additional pension');

  const revisedBasicPension = Big(Big(basicPension).mul(revisionFactor).toFixed(0, Big.round));
  const revisedAdditionalPension = Big(
    Big(additionalPension).mul(revisionFactor).toFixed(0, Big.round)
  );
  const revisedPensionIncludingAdditional = revisedBasicPension.plus(revisedAdditionalPension);
  const dr = revisedBasicPension.mul(DR_RATE_DEC_2026).toFixed(2, Big.roundDown);
  const grossPension = revisedPensionIncludingAdditional.plus(dr);
  const netPension = grossPension.minus(commutation);

  return {
    basicPension: Number(revisedPensionIncludingAdditional.toFixed(2, Big.round)),
    ...(additionalPension > 0
      ? { additionalPension: Number(revisedAdditionalPension.toFixed(2, Big.round)) }
      : {}),
    dearnessRelief: Number(dr),
    exGratia: 0,
    grossPension: Number(grossPension.toFixed(2, Big.round)),
    netPension: Number(netPension.toFixed(2, Big.round)),
    additionalExgratia: 0,
  };
}

const mar2019Month = toMonthIndex(2019, 3);
const nov2022Month = toMonthIndex(2022, 11);
const oct2023Month = OCT_2023_NEUTRALIZATION_START;
const dec2026Month = DEC_2026_MONTH;
const sep2023Month = toMonthIndex(2023, 9);

/**
 * One authoritative CPI-period register (CPI base 1960=100) for the complete
 * arrears timeline. Each average is stored exactly once. The August-2023 to
 * January-2024 IBA period straddles the policy change: its single 8881 average
 * is used for Aug-Sep 2023 under tapered DR and Oct-Jan under 100% neutralisation.
 *
 * Historical values through Feb-Jul 2023 are transcribed from the user's workbook
 * (Q Avg / Avg Index on the relevant period tab). From Aug-2023 onward, use IBA
 * DR circulars. In particular, 8881 is confirmed by the IBA Aug-2023 to Jan-2024
 * circular; it is not a separate Oct-2023-to-Jan-2024 CPI average. Neutralisation
 * itself takes effect 1-Oct-2023 under DFS order dated 5-Oct-2023.
 *
 * The workbook tabs DR Aug21 and DR Aug 21-1 contain the same 7941 average;
 * DR Aug 21-1 is a duplicate, not an additional period. Some older tabs retain
 * stale headings, so the Q Avg / Avg Index figure, not the copied title, is used.
 */
type DrPeriod = {
  startMonth: number;
  endMonth: number;
  averageCPI: number;
};

const drPeriods: DrPeriod[] = [
  // Historical half-year CPI averages from the user's DR workbook.
  { startMonth: toMonthIndex(2019, 2), endMonth: toMonthIndex(2019, 7), averageCPI: 6885 }, // Feb-Jul 2019
  { startMonth: toMonthIndex(2019, 8), endMonth: toMonthIndex(2020, 1), averageCPI: 7167 }, // Aug 2019-Jan 2020
  { startMonth: toMonthIndex(2020, 2), endMonth: toMonthIndex(2020, 7), averageCPI: 7479 }, // Feb-Jul 2020
  { startMonth: toMonthIndex(2020, 8), endMonth: toMonthIndex(2021, 1), averageCPI: 7540 }, // Aug 2020-Jan 2021
  { startMonth: toMonthIndex(2021, 2), endMonth: toMonthIndex(2021, 7), averageCPI: 7849 }, // Feb-Jul 2021
  { startMonth: toMonthIndex(2021, 8), endMonth: toMonthIndex(2022, 1), averageCPI: 7941 }, // Aug 2021-Jan 2022
  { startMonth: toMonthIndex(2022, 2), endMonth: toMonthIndex(2022, 7), averageCPI: 8239 }, // Feb-Jul 2022
  { startMonth: toMonthIndex(2022, 8), endMonth: toMonthIndex(2023, 1), averageCPI: 8456 }, // Aug 2022-Jan 2023
  { startMonth: toMonthIndex(2023, 2), endMonth: toMonthIndex(2023, 7), averageCPI: 8705 }, // Feb-Jul 2023
  // IBA circular: Aug 2023-Jan 2024, Average Index 8881. Split by policy
  // effective date at runtime, not by duplicating this CPI value in two tables.
  { startMonth: toMonthIndex(2023, 8), endMonth: toMonthIndex(2024, 1), averageCPI: 8881 },
  // IBA six-month DR circular periods after the initial Aug-2023-Jan-2024 window.
  { startMonth: toMonthIndex(2024, 2), endMonth: toMonthIndex(2024, 7), averageCPI: 9122.33 }, // Feb-Jul 2024
  { startMonth: toMonthIndex(2024, 8), endMonth: toMonthIndex(2025, 1), averageCPI: 9218.74 }, // Aug 2024-Jan 2025
  { startMonth: toMonthIndex(2025, 2), endMonth: toMonthIndex(2025, 7), averageCPI: 9481.7 }, // Feb-Jul 2025
  { startMonth: toMonthIndex(2025, 8), endMonth: toMonthIndex(2026, 1), averageCPI: 9480.0 }, // Aug 2025-Jan 2026
  { startMonth: toMonthIndex(2026, 2), endMonth: toMonthIndex(2026, 7), averageCPI: 9731.5 }, // Feb-Jul 2026
  { startMonth: toMonthIndex(2026, 8), endMonth: dec2026Month, averageCPI: 9917.76 }, // Aug 2026-Jan 2027
];

/** Return the single registered CPI average for the requested calendar month. */
function getAverageCPIForMonth(month: number): number {
  const period = drPeriods.find((entry) => month >= entry.startMonth && month <= entry.endMonth);
  if (!period) throw new RangeError(`No CPI average registered for month index ${month}`);
  return period.averageCPI;
}

function monthsWithinRange(start: number, end: number, rangeStart: number, rangeEnd: number) {
  return Math.max(
    0,
    Math.min(end, rangeEnd) - Math.max(start, rangeStart) + INCLUSIVE_MONTH_ADJUSTMENT
  );
}

/**
 * DR already drawn on the unrevised basic pension before 100% neutralisation:
 * each month is priced with its CPI average and the tapered slab schedule.
 * Tapered DR ends in September 2023.
 */
function calculateHistoricalDrDrawn(
  dateIndex: number,
  basicPension: number,
  startMonth: number,
  endMonth: number
) {
  const taperedRows = preNeutralizationTaperedDrSlabSchedule.filter(
    (row) => row.dateIndex === dateIndex
  );

  let total = Big(0);
  for (const period of drPeriods) {
    const months = monthsWithinRange(
      startMonth,
      endMonth,
      period.startMonth,
      Math.min(period.endMonth, sep2023Month)
    );
    if (months === 0) continue;

    const monthlyDr = calculateTaperedDrImpl(taperedRows, basicPension, period.averageCPI).dr;
    total = total.plus(monthlyDr.mul(months));
  }
  return total;
}

/**
 * DR already drawn on the unrevised basic pension from October 2023 onward:
 * the neutralised rate for 5th-7th BPS, and the unchanged single rate for
 * 8th-11th BPS.
 */
function calculateNeutralizedDrDrawn(
  dateIndex: number,
  basicPension: number,
  startMonth: number,
  endMonth: number
) {
  const neutralizedRows = neutralizedDrSlabSchedule.filter((row) => row.dateIndex === dateIndex);

  let total = Big(0);
  for (const period of drPeriods) {
    // For Aug 2023-Jan 2024 this counts Oct-Jan only.
    const months = monthsWithinRange(
      startMonth,
      endMonth,
      Math.max(period.startMonth, oct2023Month),
      period.endMonth
    );
    if (months === 0) continue;

    const monthlyDr = calculateDrDec2026Impl(neutralizedRows, basicPension, period.averageCPI).dr;
    total = total.plus(monthlyDr.mul(months));
  }
  return total;
}

/**
 * Revised DR rates (percent) applied to the updated/revised pension. One common
 * schedule for all BPS retirement periods. Rates up to Oct-2022 apply to the
 * Mar-2019 revised pension; rates from Nov-2022 apply to the Nov-2022 revision.
 */
const revisedDrPeriods: Array<{ startMonth: number; endMonth: number; ratePercent: string }> = [
  { startMonth: toMonthIndex(2019, 3), endMonth: toMonthIndex(2019, 7), ratePercent: '9.31' }, // Mar 2019-Jul 2019
  { startMonth: toMonthIndex(2019, 8), endMonth: toMonthIndex(2020, 1), ratePercent: '14.21' }, // Aug 2019-Jan 2020
  { startMonth: toMonthIndex(2020, 2), endMonth: toMonthIndex(2020, 7), ratePercent: '19.67' }, // Feb 2020-Jul 2020
  { startMonth: toMonthIndex(2020, 8), endMonth: toMonthIndex(2021, 1), ratePercent: '20.79' }, // Aug 2020-Jan 2021
  { startMonth: toMonthIndex(2021, 2), endMonth: toMonthIndex(2021, 7), ratePercent: '26.18' }, // Feb 2021-Jul 2021
  { startMonth: toMonthIndex(2021, 8), endMonth: toMonthIndex(2022, 1), ratePercent: '27.79' }, // Aug 2021-Jan 2022
  { startMonth: toMonthIndex(2022, 2), endMonth: toMonthIndex(2022, 7), ratePercent: '32.97' }, // Feb 2022-Jul 2022
  { startMonth: toMonthIndex(2022, 8), endMonth: toMonthIndex(2022, 10), ratePercent: '36.82' }, // Aug 2022-Oct 2022
  { startMonth: toMonthIndex(2022, 11), endMonth: toMonthIndex(2023, 1), ratePercent: '5.60' }, // Nov 2022-Jan 2023
  { startMonth: toMonthIndex(2023, 2), endMonth: toMonthIndex(2023, 7), ratePercent: '9.40' }, // Feb 2023-Jul 2023
  { startMonth: toMonthIndex(2023, 8), endMonth: toMonthIndex(2024, 1), ratePercent: '12.07' }, // Aug 2023-Jan 2024
  { startMonth: toMonthIndex(2024, 2), endMonth: toMonthIndex(2024, 7), ratePercent: '15.73' }, // Feb 2024-Jul 2024
  { startMonth: toMonthIndex(2024, 8), endMonth: toMonthIndex(2025, 1), ratePercent: '17.20' }, // Aug 2024-Jan 2025
  { startMonth: toMonthIndex(2025, 2), endMonth: toMonthIndex(2025, 7), ratePercent: '21.20' }, // Feb 2025-Jul 2025
  { startMonth: toMonthIndex(2025, 8), endMonth: toMonthIndex(2026, 1), ratePercent: '21.13' }, // Aug 2025-Jan 2026
  { startMonth: toMonthIndex(2026, 2), endMonth: toMonthIndex(2026, 7), ratePercent: '25.00' }, // Feb 2026-Jul 2026
  { startMonth: toMonthIndex(2026, 8), endMonth: toMonthIndex(2026, 12), ratePercent: '27.83' }, // Aug 2026-Dec 2026
];

/**
 * Revised DR payable for a month range, calculated period by period.
 * Cohorts after 10th BPS have no payable Mar-2019 revision before Nov-2022.
 */
function calculateRevisedDrPayable(
  dateIndex: number,
  revisedBasicMar2019: Big,
  revisedBasicNov2022: Big,
  startMonth: number,
  endMonth: number
) {
  let total = Big(0);
  for (const period of revisedDrPeriods) {
    const isMar2019Revision = period.startMonth < nov2022Month;
    if (isMar2019Revision && dateIndex > BPS.TENTH_BPS) continue;

    const months = monthsWithinRange(startMonth, endMonth, period.startMonth, period.endMonth);
    if (months === 0) continue;

    const revisedBasic = isMar2019Revision ? revisedBasicMar2019 : revisedBasicNov2022;
    total = total.plus(
      revisedBasic.mul(period.ratePercent).div(PERCENTAGE_DIVISOR).mul(months)
    );
  }
  return total;
}

function calculateArrearsForRange(
  dateIndex: number,
  basicPension: number,
  startMonth: number,
  endMonth: number
) {
  if (!isBpsDateIndex(dateIndex)) {
    throw new RangeError(`Unsupported retirement period: dateIndex ${dateIndex}`);
  }
  assertNonNegativeAmount(basicPension, 'Basic pension');

  if (
    !Number.isInteger(startMonth) ||
    !Number.isInteger(endMonth) ||
    startMonth < mar2019Month ||
    endMonth > dec2026Month ||
    startMonth > endMonth
  ) {
    throw new RangeError(`Unsupported arrears range: ${startMonth} - ${endMonth}`);
  }

  const mar2019RevisionFactor = pensionRevisionFactorMar2019[getBpsArrayIndex(dateIndex)];
  const jan2027RevisionFactor = pensionRevisionFactorJan2027[getBpsArrayIndex(dateIndex)];
  if (mar2019RevisionFactor === undefined || jan2027RevisionFactor === undefined) {
    throw new RangeError(`Unsupported retirement period: ${getRetirementPeriodLabel(dateIndex)}`);
  }
  if (dateIndex === BPS.TWELFTH_BPS) {
    return Big(0);
  }

  const pension = Big(basicPension);
  const revisedBasicMar2019 = pension.mul(mar2019RevisionFactor);
  const revisedBasicNov2022 = pension.mul(jan2027RevisionFactor);

  // Revised pension payable: Mar 2019 factor up to Oct 2022, then Nov 2022
  // factor through Dec 2026.
  const mar2019Months =
    dateIndex <= BPS.TENTH_BPS
      ? monthsWithinRange(startMonth, endMonth, mar2019Month, nov2022Month - 1)
      : 0;
  const nov2022Months = monthsWithinRange(startMonth, endMonth, nov2022Month, dec2026Month);

  const revisedBasicPayable = revisedBasicMar2019
    .mul(mar2019Months)
    .plus(revisedBasicNov2022.mul(nov2022Months));

  // Revised DR on the revised pension, at the rate for each period.
  const revisedDrPayable = calculateRevisedDrPayable(
    dateIndex,
    revisedBasicMar2019,
    revisedBasicNov2022,
    startMonth,
    endMonth
  );

  // Deduct the basic pension already drawn over the eligible arrears period.
  const eligibilityStartMonth = dateIndex <= BPS.TENTH_BPS ? mar2019Month : nov2022Month;
  const drawnStartMonth = Math.max(startMonth, eligibilityStartMonth);
  const basicPensionDrawn = pension.mul(
    monthsWithinRange(startMonth, endMonth, eligibilityStartMonth, dec2026Month)
  );

  // Deduct the DR already drawn: tapered up to Sep 2023, neutralised afterwards.
  const historicalDrDrawn = calculateHistoricalDrDrawn(
    dateIndex,
    basicPension,
    drawnStartMonth,
    endMonth
  );
  const neutralizedDrDrawn = calculateNeutralizedDrDrawn(
    dateIndex,
    basicPension,
    drawnStartMonth,
    endMonth
  );

  // Ex-gratia under the 12th BPS Joint Note applies from November 2022.
  // The separate Rs.800/Rs.450 benefit applies from 1 October 2023.
  const { exGratia, additionalExgratia } = calculateDec2026Pension(dateIndex, basicPension, 0);
  const exGratiaMonths = monthsWithinRange(startMonth, endMonth, oct2023Month, dec2026Month);
  const exGratiaDrawn = Big(additionalExgratia)
    .mul(nov2022Months)
    .plus(Big(exGratia).mul(exGratiaMonths));

  return revisedBasicPayable
    .plus(revisedDrPayable)
    .minus(basicPensionDrawn)
    .minus(historicalDrDrawn)
    .minus(neutralizedDrDrawn)
    .minus(exGratiaDrawn);
}

function calculateAdditionalPensionArrearsForRange(
  dateIndex: number,
  additionalPension: number,
  startMonth: number,
  endMonth: number
) {
  if (!isBpsDateIndex(dateIndex)) {
    throw new RangeError(`Unsupported retirement period: dateIndex ${dateIndex}`);
  }
  assertNonNegativeAmount(additionalPension, 'Additional pension');
  if (
    !Number.isInteger(startMonth) ||
    !Number.isInteger(endMonth) ||
    startMonth < mar2019Month ||
    endMonth > dec2026Month ||
    startMonth > endMonth
  ) {
    throw new RangeError(`Unsupported arrears range: ${startMonth} - ${endMonth}`);
  }
  if (dateIndex === BPS.TWELFTH_BPS) return Big(0);

  const mar2019RevisionFactor = pensionRevisionFactorMar2019[getBpsArrayIndex(dateIndex)];
  const jan2027RevisionFactor = pensionRevisionFactorJan2027[getBpsArrayIndex(dateIndex)];
  if (mar2019RevisionFactor === undefined || jan2027RevisionFactor === undefined) {
    throw new RangeError(`Unsupported retirement period: ${getRetirementPeriodLabel(dateIndex)}`);
  }

  const mar2019Months =
    dateIndex <= BPS.TENTH_BPS
      ? monthsWithinRange(startMonth, endMonth, mar2019Month, nov2022Month - 1)
      : 0;
  const nov2022Months = monthsWithinRange(startMonth, endMonth, nov2022Month, dec2026Month);
  const eligibilityStartMonth = dateIndex <= BPS.TENTH_BPS ? mar2019Month : nov2022Month;
  const drawnMonths = monthsWithinRange(startMonth, endMonth, eligibilityStartMonth, dec2026Month);
  const additional = Big(additionalPension);

  return additional
    .mul(mar2019RevisionFactor)
    .mul(mar2019Months)
    .plus(additional.mul(jan2027RevisionFactor).mul(nov2022Months))
    .minus(additional.mul(drawnMonths));
}

function calculateArrears(dateIndex: number, basicPension: number, additionalPension = 0) {
  assertNonNegativeAmount(additionalPension, 'Additional pension');
  const arrears = calculateArrearsForRange(
    dateIndex,
    basicPension,
    mar2019Month,
    dec2026Month
  ).plus(
    calculateAdditionalPensionArrearsForRange(
      dateIndex,
      additionalPension,
      mar2019Month,
      dec2026Month
    )
  );
  return Number(arrears.toFixed(2, Big.round));
}

function getFamilyPensionArrearsSegments(
  basicPension: number,
  startingFamilyPension: number,
  transitionDate: string | null,
  changes: FamilyPensionArrearsInputs['changes'],
  additionalPension = 0
) {
  assertNonNegativeAmount(basicPension, 'Basic pension');
  assertNonNegativeAmount(startingFamilyPension, 'Family pension');
  assertNonNegativeAmount(additionalPension, 'Additional pension');

  const startingMonth = transitionDate
    ? (() => {
        if (!YEAR_MONTH_PATTERN.test(transitionDate)) {
          throw new RangeError(`Family-pension transition date must be YYYY-MM: ${transitionDate}`);
        }
        const [year, month] = transitionDate.split('-').map(Number);
        const monthIndex = toMonthIndex(year, month);
        if (monthIndex <= mar2019Month || monthIndex > dec2026Month) {
          throw new RangeError(`Unsupported family-pension transition month: ${transitionDate}`);
        }
        return monthIndex;
      })()
    : mar2019Month;

  const segments: Array<{
    startMonth: number;
    endMonth: number;
    pension: number;
    isBasicPension: boolean;
  }> = [];
  if (startingMonth > mar2019Month) {
    segments.push({
      startMonth: mar2019Month,
      endMonth: startingMonth - 1,
      pension: basicPension,
      isBasicPension: true,
    });
  }

  let previousMonth = startingMonth;
  let segmentStart = startingMonth;
  let segmentPension = startingFamilyPension;
  for (const change of changes) {
    assertNonNegativeAmount(change.amount, 'Family pension');
    if (!YEAR_MONTH_PATTERN.test(change.effectiveDate)) {
      throw new RangeError(`Family-pension change date must be YYYY-MM: ${change.effectiveDate}`);
    }

    const [year, month] = change.effectiveDate.split('-').map(Number);
    const changeMonth = toMonthIndex(year, month);
    if (
      changeMonth <= previousMonth ||
      changeMonth > dec2026Month ||
      changeMonth < mar2019Month + 1
    ) {
      throw new RangeError(`Unsupported family-pension change month: ${change.effectiveDate}`);
    }
    segments.push({
      startMonth: segmentStart,
      endMonth: changeMonth - 1,
      pension: segmentPension,
      isBasicPension: false,
    });
    previousMonth = changeMonth;
    segmentStart = changeMonth;
    segmentPension = change.amount;
  }

  segments.push({
    startMonth: segmentStart,
    endMonth: dec2026Month,
    pension: segmentPension,
    isBasicPension: false,
  });
  return segments;
}

function calculateArrearsWithFamilyPension(
  dateIndex: number,
  basicPension: number,
  startingFamilyPension: number,
  transitionDate: string | null,
  changes: FamilyPensionArrearsInputs['changes'],
  additionalPension = 0
) {
  const segments = getFamilyPensionArrearsSegments(
    basicPension,
    startingFamilyPension,
    transitionDate,
    changes,
    additionalPension
  );
  const before = segments
    .filter((segment) => segment.isBasicPension)
    .reduce((total, segment) => {
      const segmentArrears = calculateArrearsForRange(
        dateIndex,
        segment.pension,
        segment.startMonth,
        segment.endMonth
      ).plus(
        calculateAdditionalPensionArrearsForRange(
          dateIndex,
          additionalPension,
          segment.startMonth,
          segment.endMonth
        )
      );
      return total.plus(segmentArrears);
    }, Big(0));
  const after = segments
    .filter((segment) => !segment.isBasicPension)
    .reduce(
      (total, segment) =>
        total.plus(
          calculateArrearsForRange(dateIndex, segment.pension, segment.startMonth, segment.endMonth)
        ),
      Big(0)
    );
  const roundedBefore = Number(before.toFixed(2, Big.round));
  const roundedTotal = Number(before.plus(after).toFixed(2, Big.round));

  return {
    beforeFamilyPension: roundedBefore,
    afterFamilyPension: Number((roundedTotal - roundedBefore).toFixed(2)),
  };
}

function calculateArrearsByFinancialYear(
  dateIndex: number,
  basicPension: number,
  familyPension?: FamilyPensionArrearsInputs,
  additionalPension = 0
): FinancialYearArrears[] {
  assertNonNegativeAmount(additionalPension, 'Additional pension');
  if (!familyPension) {
    assertNonNegativeAmount(basicPension, 'Basic pension');
  }
  const segments = familyPension
    ? getFamilyPensionArrearsSegments(
        basicPension,
        familyPension.startingAmount,
        familyPension.transitionDate,
        familyPension.changes,
        additionalPension
      )
    : [
        {
          startMonth: mar2019Month,
          endMonth: dec2026Month,
          pension: basicPension,
          isBasicPension: true,
        },
      ];

  const total = segments.reduce(
    (sum, segment) =>
      sum
        .plus(
          calculateArrearsForRange(dateIndex, segment.pension, segment.startMonth, segment.endMonth)
        )
        .plus(
          segment.isBasicPension
            ? calculateAdditionalPensionArrearsForRange(
                dateIndex,
                additionalPension,
                segment.startMonth,
                segment.endMonth
              )
            : Big(0)
        ),
    Big(0)
  );

  const financialYears: FinancialYearArrears[] = [];
  for (let year = 2018; year <= 2026; year += 1) {
    const yearStart = Math.max(mar2019Month, toMonthIndex(year, 4));
    const yearEnd = Math.min(dec2026Month, toMonthIndex(year + 1, 3));
    const calculateAmountForSegments = (isBasicPension: boolean) =>
      segments
        .filter((segment) => segment.isBasicPension === isBasicPension)
        .reduce((sum, segment) => {
          const startMonth = Math.max(yearStart, segment.startMonth);
          const endMonth = Math.min(yearEnd, segment.endMonth);
          return startMonth <= endMonth
            ? sum.plus(calculateArrearsForRange(dateIndex, segment.pension, startMonth, endMonth))
            : sum;
        }, Big(0));
    const additionalPensionArrears = segments
      .filter((segment) => segment.isBasicPension)
      .reduce((sum, segment) => {
        const startMonth = Math.max(yearStart, segment.startMonth);
        const endMonth = Math.min(yearEnd, segment.endMonth);
        return startMonth <= endMonth
          ? sum.plus(
              calculateAdditionalPensionArrearsForRange(
                dateIndex,
                additionalPension,
                startMonth,
                endMonth
              )
            )
          : sum;
      }, Big(0));
    const serviceArrears = calculateAmountForSegments(true).plus(additionalPensionArrears);
    const servicePensionArrears = Number(serviceArrears.toFixed(2, Big.round));
    const amount = serviceArrears.plus(calculateAmountForSegments(false));
    const arrears = Number(amount.toFixed(2, Big.round));
    financialYears.push({
      financialYear: `${year}-${String(year + 1).slice(-2)}`,
      arrears,
      servicePensionArrears,
      familyPensionArrears: Number((arrears - servicePensionArrears).toFixed(2)),
    });
  }

  const roundedTotal = Number(total.toFixed(2, Big.round));
  const roundedYearTotal = financialYears.reduce((sum, year) => sum + year.arrears, 0);
  const lastYear = financialYears[financialYears.length - 1];
  const roundingAdjustment = Number((roundedTotal - roundedYearTotal).toFixed(2));
  lastYear.arrears = Number((lastYear.arrears + roundingAdjustment).toFixed(2));
  if (segments.some((segment) => !segment.isBasicPension)) {
    lastYear.familyPensionArrears = Number(
      (lastYear.familyPensionArrears + roundingAdjustment).toFixed(2)
    );
  } else {
    lastYear.servicePensionArrears = Number(
      (lastYear.servicePensionArrears + roundingAdjustment).toFixed(2)
    );
  }
  return financialYears;
}

export {
  calculateArrears,
  calculateArrearsByFinancialYear,
  calculateArrearsWithFamilyPension,
  calculateDec2026Pension,
  calculateJan2027Pension,
};
