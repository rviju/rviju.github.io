import Big from 'big.js';
import { DrTableRowType } from './types';

class DrTableRow implements DrTableRowType {
  public dateIndex: number;
  //  public from: number;
  public upTo: number;
  public baseIndex: number;
  public factor: number;
  public exGratia: number;

  constructor(
    dateIndex: number,
    upTo: number,
    baseIndex: number,
    factor: number,
    exGratia: number
  ) {
    this.dateIndex = dateIndex;
    //this.from = from;
    this.upTo = upTo;
    this.baseIndex = baseIndex;
    this.factor = factor;
    this.exGratia = exGratia;
  }
}

export const AverageIndex = {
  onDec2026: 9917.0,
  onOct2022: 8456.0,
};

const truthTableDec2026: Array<DrTableRow> = [
  new DrTableRow(1, 1250, 600, 0.67, 800),
  new DrTableRow(1, 2000, 600, 0.67, 450),
  new DrTableRow(1, 2130, 600, 0.67, 0),
  new DrTableRow(1, 1_00_00_000, 600, 0.67, 0),
  new DrTableRow(2, 2400, 1148, 0.35, 800),
  new DrTableRow(2, 3850, 1148, 0.35, 450),
  new DrTableRow(2, 4100, 1148, 0.35, 0),
  new DrTableRow(2, 1_00_00_000, 1148, 0.35, 0),
  new DrTableRow(3, 3550, 1684, 0.24, 800),
  new DrTableRow(3, 5650, 1684, 0.24, 450),
  new DrTableRow(3, 6010, 1684, 0.24, 0),
  new DrTableRow(3, 1_00_00_000, 1684, 0.24, 0),
  new DrTableRow(4, 1_00_00_000, 2288, 0.18, 0),
  new DrTableRow(5, 1_00_00_000, 2836, 0.15, 0),
  new DrTableRow(6, 1_00_00_000, 4440, 0.1, 0),
  new DrTableRow(7, 1_00_00_000, 6352, 0.07, 0),
];

const truthTableOct2022: Array<DrTableRow> = [
  new DrTableRow(1, 1250, 600, 0.67, 0),
  new DrTableRow(1, 2000, 600, 0.55, 0),
  new DrTableRow(1, 2130, 600, 0.33, 0),
  new DrTableRow(1, 1_00_00_000, 600, 0.17, 0),
  new DrTableRow(2, 2400, 1148, 0.35, 0),
  new DrTableRow(2, 3850, 1148, 0.29, 0),
  new DrTableRow(2, 4100, 1148, 0.17, 0),
  new DrTableRow(2, 1_00_00_000, 1148, 0.09, 0),
  new DrTableRow(3, 3550, 1684, 0.24, 0),
  new DrTableRow(3, 5650, 1684, 0.2, 0),
  new DrTableRow(3, 6010, 1684, 0.12, 0),
  new DrTableRow(3, 1_00_00_000, 1684, 0.06, 0),
  new DrTableRow(4, 1_00_00_000, 2288, 0.18, 0),
  new DrTableRow(5, 1_00_00_000, 2836, 0.15, 0),
  new DrTableRow(6, 1_00_00_000, 4440, 0.1, 0),
  new DrTableRow(7, 1_00_00_000, 6352, 0.07, 0),
];

const exGratiaFactorMar2024 = [0.17, 0.15, 0.12, 0.07, 0.05, 0.03, 0.02];
const pensionRevisionFactorJan2027 = [28.82, 13.66, 8.43, 5.62, 4.1, 2.33, 1.43, 1];
const pensionRevisionFactorMar2019 = [20.15, 9.55, 5.9, 3.93, 2.87, 1.63, 1, 0];
const weightedAverageOldDrFactor = [
  13.243762,
  6.438883,
  4.093634,
  2.798426,
  2.126521,
  1.016681,
  0.50757,
  0,
];

function calculateDrPercentage(drInfo: DrTableRow, avgIndex: number) {
  const avg = Big(avgIndex);
  const numberOfSlabs = Big(avg.minus(drInfo.baseIndex).div(4).toFixed(0, Big.roundDown));
  //console.log('Number of Slabs:', numberOfSlabs.toString());
  const result = numberOfSlabs.mul(drInfo.factor).toFixed(2, Big.round);
  //console.log('DR %', result);
  return result;
}

function calculateDrDec2026Impl(
  filteredRecords: DrTableRow[],
  basicPension: number,
  avgIndex: number
) {
  const numberOfRecords = filteredRecords.length;
  if (numberOfRecords === 1) {
    const pension = Big(basicPension);
    const dr = pension.mul(calculateDrPercentage(filteredRecords[0], avgIndex)).div(100);
    return { dr, exGratia: filteredRecords[0].exGratia };
  } else {
    let index = 0;
    let dr = Big(0);

    while (filteredRecords[index].upTo < basicPension) {
      index++;
    }
    const num = Big(basicPension);
    const drValue = num.mul(calculateDrPercentage(filteredRecords[index], avgIndex)).div(100);
    dr = dr.plus(drValue);
    const exGratia = filteredRecords[index].exGratia;
    return { dr, exGratia };
  }
}

function calculateDrOct2022Impl(
  filteredRecords: DrTableRow[],
  basicPension: number,
  avgIndex: number
) {
  const numberOfRecords = filteredRecords.length;
  //console.log('Number of records', numberOfRecords);
  if (numberOfRecords === 1) {
    const pension = Big(basicPension);
    return { dr: pension.mul(calculateDrPercentage(filteredRecords[0], avgIndex)).div(100) };
  } else {
    let index = 0;
    let dr = Big(0);
    let lastTo = 0;
    while (filteredRecords[index].upTo <= basicPension) {
      const num = Big(filteredRecords[index].upTo);
      const drValue = num
        .minus(lastTo)
        .mul(calculateDrPercentage(filteredRecords[index], avgIndex))
        .div(100);
      dr = dr.plus(drValue);
      lastTo = filteredRecords[index].upTo;
      index++;
    }
    const num = Big(basicPension);
    const drValue = num
      .minus(lastTo)
      .mul(calculateDrPercentage(filteredRecords[index], avgIndex))
      .div(100);
    dr = dr.plus(drValue);
    return { dr };
  }
}

function calculateDec2026Dr(dateIndex: number, basicPension: number) {
  const avgIndex = AverageIndex.onDec2026;
  const filteredRecords = truthTableDec2026.filter((val) => val.dateIndex === dateIndex);
  return calculateDrDec2026Impl(filteredRecords, basicPension, avgIndex);
}

function calculateOct2022Dr(dateIndex: number, basicPension: number) {
  const avgIndex = AverageIndex.onOct2022;
  const filteredRecords = truthTableOct2022.filter((val) => val.dateIndex === dateIndex);
  return calculateDrOct2022Impl(filteredRecords, basicPension, avgIndex);
}

export function calculateDrDec2026(dateIndex: number, basicPension: number) {
  if (dateIndex <= 7) {
    const dec2026Dr = calculateDec2026Dr(dateIndex, basicPension);
    const oct2022Dr = calculateOct2022Dr(dateIndex, basicPension);
    const exGratiaFactorMar2024BasedOnDateIndex = exGratiaFactorMar2024[dateIndex - 1];
    const exGratiaIncreasePerMonth =
      Math.round(
        Big(basicPension).plus(oct2022Dr.dr).mul(exGratiaFactorMar2024BasedOnDateIndex).toNumber() /
          100
      ) * 100;
    return {
      dr: dec2026Dr.dr.toFixed(2, Big.roundDown),
      exGratia: dec2026Dr.exGratia,
      additionalExgratia: exGratiaIncreasePerMonth,
    };
  } else {
    return {
      dr: Big(basicPension).mul(0.2783).toFixed(2, Big.roundDown),
      exGratia: 0,
      additionalExgratia: 0,
    };
  }
}

export function calculateJan2027Pension(
  dateIndex: number,
  basicPension: number,
  commutation: number
) {
  const revisionFactor = pensionRevisionFactorJan2027[dateIndex - 1];
  if (revisionFactor === undefined) {
    throw new RangeError(`Unsupported retirement period index: ${dateIndex}`);
  }

  const revisedBasicPension = Big(Big(basicPension).mul(revisionFactor).toFixed(0, Big.round));
  const dr = revisedBasicPension.mul(0.2783).toFixed(2, Big.roundDown);
  const grossPension = revisedBasicPension.plus(dr);
  const netPension = grossPension.minus(commutation);

  return {
    basicPension: Number(revisedBasicPension.toFixed(2, Big.round)),
    dr: Number(dr),
    grossPension: Number(grossPension.toFixed(2, Big.round)),
    netPension: Number(netPension.toFixed(2, Big.round)),
  };
}

export function calculateArrears(dateIndex: number, basicPension: number) {
  const mar2019RevisionFactor = pensionRevisionFactorMar2019[dateIndex - 1];
  const jan2027RevisionFactor = pensionRevisionFactorJan2027[dateIndex - 1];
  const oldDrFactor = weightedAverageOldDrFactor[dateIndex - 1];
  if (
    mar2019RevisionFactor === undefined ||
    jan2027RevisionFactor === undefined ||
    oldDrFactor === undefined
  ) {
    throw new RangeError(`Unsupported retirement period index: ${dateIndex}`);
  }

  const basic = Big(basicPension);
  const revisedBasicMar2019 = basic.mul(mar2019RevisionFactor);
  const revisedBasicNov2022 = basic.mul(jan2027RevisionFactor);
  const mar2019ArrearsMonths = dateIndex <= 6 ? 44 : 0;
  const drArrears = revisedBasicMar2019
    .mul(0.228789)
    .mul(mar2019ArrearsMonths)
    .plus(revisedBasicNov2022.mul(0.177266).mul(50));
  const pensionPayable = revisedBasicMar2019
    .mul(mar2019ArrearsMonths)
    .plus(revisedBasicNov2022.mul(50))
    .plus(drArrears);

  const basicPensionDrawnMonths = dateIndex <= 6 ? 94 : dateIndex === 7 ? 50 : 0;
  const basicPensionDrawn = basic.mul(basicPensionDrawnMonths);
  const drDrawn = basicPensionDrawn.mul(oldDrFactor);
  const { exGratia, additionalExgratia } = calculateDrDec2026(dateIndex, basicPension);
  const exGratiaDrawn = Big(additionalExgratia).mul(50).plus(Big(exGratia).mul(39));
  const pensionPaid = basicPensionDrawn.plus(drDrawn).plus(exGratiaDrawn);

  return Number(pensionPayable.minus(pensionPaid).toFixed(2, Big.round));
}

const mar2019Month = 2019 * 12 + 2;
const nov2022Month = 2022 * 12 + 10;
const oct2023Month = 2023 * 12 + 9;
const dec2026Month = 2026 * 12 + 11;

function monthsWithinRange(start: number, end: number, rangeStart: number, rangeEnd: number) {
  return Math.max(0, Math.min(end, rangeEnd) - Math.max(start, rangeStart) + 1);
}

function calculateArrearsForRange(
  dateIndex: number,
  basicPension: number,
  startMonth: number,
  endMonth: number
) {
  const mar2019RevisionFactor = pensionRevisionFactorMar2019[dateIndex - 1];
  const jan2027RevisionFactor = pensionRevisionFactorJan2027[dateIndex - 1];
  const oldDrFactor = weightedAverageOldDrFactor[dateIndex - 1];
  if (
    mar2019RevisionFactor === undefined ||
    jan2027RevisionFactor === undefined ||
    oldDrFactor === undefined
  ) {
    throw new RangeError(`Unsupported retirement period index: ${dateIndex}`);
  }

  const pension = Big(basicPension);
  const revisedBasicMar2019 = pension.mul(mar2019RevisionFactor);
  const revisedBasicNov2022 = pension.mul(jan2027RevisionFactor);
  const mar2019Months =
    dateIndex <= 6 ? monthsWithinRange(startMonth, endMonth, mar2019Month, nov2022Month - 1) : 0;
  const nov2022Months = monthsWithinRange(startMonth, endMonth, nov2022Month, dec2026Month);
  const drArrears = revisedBasicMar2019
    .mul(0.228789)
    .mul(mar2019Months)
    .plus(revisedBasicNov2022.mul(0.177266).mul(nov2022Months));
  const pensionPayable = revisedBasicMar2019
    .mul(mar2019Months)
    .plus(revisedBasicNov2022.mul(nov2022Months))
    .plus(drArrears);

  const drawnMonths =
    dateIndex <= 6
      ? monthsWithinRange(startMonth, endMonth, mar2019Month, dec2026Month)
      : dateIndex === 7
      ? nov2022Months
      : 0;
  const basicPensionDrawn = pension.mul(drawnMonths);
  const drDrawn = basicPensionDrawn.mul(oldDrFactor);
  const { exGratia, additionalExgratia } = calculateDrDec2026(dateIndex, basicPension);
  const additionalExgratiaMonths = nov2022Months;
  const exGratiaMonths = monthsWithinRange(startMonth, endMonth, oct2023Month, dec2026Month);
  const exGratiaDrawn = Big(additionalExgratia)
    .mul(additionalExgratiaMonths)
    .plus(Big(exGratia).mul(exGratiaMonths));

  return pensionPayable.minus(basicPensionDrawn).minus(drDrawn).minus(exGratiaDrawn);
}

export function calculateArrearsWithFamilyPension(
  dateIndex: number,
  basicPension: number,
  familyPension: number,
  transitionDate: string
) {
  const [year, month] = transitionDate.split('-').map(Number);
  const transitionMonth = year * 12 + month - 1;
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12 ||
    transitionMonth <= mar2019Month ||
    transitionMonth > dec2026Month
  ) {
    throw new RangeError(`Unsupported family-pension transition month: ${transitionDate}`);
  }

  const before = calculateArrearsForRange(
    dateIndex,
    basicPension,
    mar2019Month,
    transitionMonth - 1
  );
  const after = calculateArrearsForRange(dateIndex, familyPension, transitionMonth, dec2026Month);
  const roundedBefore = Number(before.toFixed(2, Big.round));
  const roundedTotal = Number(before.plus(after).toFixed(2, Big.round));

  return {
    beforeFamilyPension: roundedBefore,
    afterFamilyPension: Number((roundedTotal - roundedBefore).toFixed(2)),
  };
}
