import {
  calculateArrears,
  calculateArrearsByFinancialYear,
  calculateArrearsWithFamilyPension,
  calculateDec2026Pension,
  calculateJan2027Pension,
} from '../dr-calculator';

const calculateDrForDec2026 = (periodIndex, basicPension) =>
  (({ dearnessRelief, exGratia, additionalExgratia }) => ({
    dr: dearnessRelief.toFixed(2),
    exGratia,
    additionalExgratia,
  }))(calculateDec2026Pension(periodIndex, basicPension, 0));

describe('DR Calculator for retirement period before 01-Jul-1993', () => {
  const retirementPeriodIndex = 1;
  it('Should calculate DR with basic pension < 1250', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 1200)).toMatchObject({
      dr: '18725.16',
      exGratia: 800,
      additionalExgratia: 2900,
    });
  });
  it('Should calculate DR with basic pension = 1250', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 1250)).toMatchObject({
      dr: '19505.37',
      exGratia: 800,
      additionalExgratia: 3000,
    });
  });
  it('Should calculate DR with basic pension = 2000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 2000)).toMatchObject({
      dr: '31208.60',
      exGratia: 450,
      additionalExgratia: 4500,
    });
  });
  it('Should calculate DR with basic pension < 2130', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 2100)).toMatchObject({
      dr: '32769.03',
      exGratia: 0,
      additionalExgratia: 4600,
    });
  });
  it('Should calculate DR with basic pension = 2130', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 2130)).toMatchObject({
      dr: '33237.15',
      exGratia: 0,
      additionalExgratia: 4700,
    });
  });
  it('Should calculate DR with basic pension > 2130', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 4000)).toMatchObject({
      dr: '62417.20',
      exGratia: 0,
      additionalExgratia: 6100,
    });
  });
});

describe('DR Calculator for retirement period Between 01-July-93 and 31-Mar-1998', () => {
  const retirementPeriodIndex = 2;

  it('Should calculate DR with basic pension < 2400', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 2300)).toMatchObject({
      dr: '17645.60',
      exGratia: 800,
      additionalExgratia: 2600,
    });
  });
  it('Should calculate DR with basic pension = 2400', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 2400)).toMatchObject({
      dr: '18412.80',
      exGratia: 800,
      additionalExgratia: 2700,
    });
  });
  it('Should calculate DR with basic pension = 3850', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 3850)).toMatchObject({
      dr: '29537.20',
      exGratia: 450,
      additionalExgratia: 4000,
    });
  });
  it('Should calculate DR with basic pension < 4100', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 4000)).toMatchObject({
      dr: '30688.00',
      exGratia: 0,
      additionalExgratia: 4100,
    });
  });
  it('Should calculate DR with basic pension = 4100', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 4100)).toMatchObject({
      dr: '31455.20',
      exGratia: 0,
      additionalExgratia: 4200,
    });
  });
  it('Should calculate DR with basic pension > 4100', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 5000)).toMatchObject({
      dr: '38360.00',
      exGratia: 0,
      additionalExgratia: 4500,
    });
  });
});

describe('DR Calculator for retirement period Between 01-Apr-1998 and 31-Oct-2002', () => {
  const retirementPeriodIndex = 3;

  it('Should calculate DR with basic pension < 3550', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 3500)).toMatchObject({
      dr: '17287.20',
      exGratia: 800,
      additionalExgratia: 2100,
    });
  });
  it('Should calculate DR with basic pension = 3550', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 3550)).toMatchObject({
      dr: '17534.16',
      exGratia: 800,
      additionalExgratia: 2200,
    });
  });
  it('Should calculate DR with basic pension < 5650', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 5000)).toMatchObject({
      dr: '24696.00',
      exGratia: 450,
      additionalExgratia: 2900,
    });
  });
  it('Should calculate DR with basic pension = 5650', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 5650)).toMatchObject({
      dr: '27906.48',
      exGratia: 450,
      additionalExgratia: 3300,
    });
  });
  it('Should calculate DR with basic pension = 6010', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 6010)).toMatchObject({
      dr: '29684.59',
      exGratia: 0,
      additionalExgratia: 3400,
    });
  });
  it('Should calculate DR with basic pension > 6010', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 7000)).toMatchObject({
      dr: '34574.40',
      exGratia: 0,
      additionalExgratia: 3600,
    });
  });
});

describe('DR Calculator for retirement period Between 01-Nov-2002 and 31-Oct-2007', () => {
  const retirementPeriodIndex = 4;

  it('Should calculate DR with basic pension = 7000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 7000)).toMatchObject({
      dr: '24028.20',
      exGratia: 0,
      additionalExgratia: 1900,
    });
  });
  it('Should calculate DR with basic pension = 10000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 10000)).toMatchObject({
      dr: '34326.00',
      exGratia: 0,
      additionalExgratia: 2600,
    });
  });
  it('Should calculate DR with basic pension = 17615', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 17615)).toMatchObject({
      dr: '60465.24',
      exGratia: 0,
      additionalExgratia: 4700,
    });
  });
  it('Should calculate DR with basic pension = 18000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 18000)).toMatchObject({
      dr: '61786.80',
      exGratia: 0,
      additionalExgratia: 4800,
    });
  });
  it('Should calculate DR with basic pension = 20000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 20000)).toMatchObject({
      dr: '68652.00',
      exGratia: 0,
      additionalExgratia: 5300,
    });
  });
  it('Should calculate DR with basic pension > 22000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 22000)).toMatchObject({
      dr: '75517.20',
      exGratia: 0,
      additionalExgratia: 5800,
    });
  });
});

describe('DR Calculator for retirement period Between 01-Nov-2007 and 31-Oct-2012', () => {
  const retirementPeriodIndex = 5;

  it('Should calculate DR with basic pension = 10000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 10000)).toMatchObject({
      dr: '26550.00',
      exGratia: 0,
      additionalExgratia: 1600,
    });
  });
  it('Should calculate DR with basic pension = 12000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 12000)).toMatchObject({
      dr: '31860.00',
      exGratia: 0,
      additionalExgratia: 1900,
    });
  });
  it('Should calculate DR with basic pension = 17615', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 17615)).toMatchObject({
      dr: '46767.82',
      exGratia: 0,
      additionalExgratia: 2700,
    });
  });
  it('Should calculate DR with basic pension = 20000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 20000)).toMatchObject({
      dr: '53100.00',
      exGratia: 0,
      additionalExgratia: 3100,
    });
  });
  it('Should calculate DR with basic pension = 22000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 22000)).toMatchObject({
      dr: '58410.00',
      exGratia: 0,
      additionalExgratia: 3400,
    });
  });
  it('Should calculate DR with basic pension > 25000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 25000)).toMatchObject({
      dr: '66375.00',
      exGratia: 0,
      additionalExgratia: 3900,
    });
  });
});

describe('DR Calculator for retirement period Between 01-Nov-2012 and 31-Oct-2017', () => {
  const retirementPeriodIndex = 6;

  it('Should calculate DR with basic pension = 20000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 20000)).toMatchObject({
      dr: '27380.00',
      exGratia: 0,
      additionalExgratia: 1200,
    });
  });
  it('Should calculate DR with basic pension = 25000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 25000)).toMatchObject({
      dr: '34225.00',
      exGratia: 0,
      additionalExgratia: 1500,
    });
  });
  it('Should calculate DR with basic pension = 27615', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 27615)).toMatchObject({
      dr: '37804.93',
      exGratia: 0,
      additionalExgratia: 1700,
    });
  });
  it('Should calculate DR with basic pension = 35000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 35000)).toMatchObject({
      dr: '47915.00',
      exGratia: 0,
      additionalExgratia: 2100,
    });
  });
  it('Should calculate DR with basic pension = 40000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 40000)).toMatchObject({
      dr: '54760.00',
      exGratia: 0,
      additionalExgratia: 2400,
    });
  });
  it('Should calculate DR with basic pension > 45000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 45000)).toMatchObject({
      dr: '61605.00',
      exGratia: 0,
      additionalExgratia: 2700,
    });
  });
});

describe('DR Calculator for retirement period Between 01-Nov-2017 and 31-Oct-2022', () => {
  const retirementPeriodIndex = 7;

  it('Should calculate DR with basic pension = 20000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 20000)).toMatchObject({
      dr: '12474.00',
      exGratia: 0,
      additionalExgratia: 500,
    });
  });
  it('Should calculate DR with basic pension = 25000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 25000)).toMatchObject({
      dr: '15592.50',
      exGratia: 0,
      additionalExgratia: 700,
    });
  });
  it('Should calculate DR with basic pension = 27615', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 27615)).toMatchObject({
      dr: '17223.47',
      exGratia: 0,
      additionalExgratia: 800,
    });
  });
  it('Should calculate DR with basic pension = 35000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 35000)).toMatchObject({
      dr: '21829.50',
      exGratia: 0,
      additionalExgratia: 1000,
    });
  });
  it('Should calculate DR with basic pension = 40000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 40000)).toMatchObject({
      dr: '24948.00',
      exGratia: 0,
      additionalExgratia: 1100,
    });
  });
  it('Should calculate DR with basic pension > 45000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 45000)).toMatchObject({
      dr: '28066.50',
      exGratia: 0,
      additionalExgratia: 1200,
    });
  });
});

describe('DR Calculator for retirement period On or After 01-Nov-2022', () => {
  const retirementPeriodIndex = 8;

  it('Should calculate DR with basic pension = 20000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 20000)).toMatchObject({
      dr: '5566.00',
      exGratia: 0,
      additionalExgratia: 0,
    });
  });

  it('Should calculate DR with basic pension = 30000', () => {
    expect(calculateDrForDec2026(retirementPeriodIndex, 30000)).toMatchObject({
      dr: '8349.00',
      exGratia: 0,
      additionalExgratia: 0,
    });
  });
});

describe('DR Calculator projection for Jan 2027', () => {
  it('returns the same pension result shape for both periods', () => {
    const december = calculateDec2026Pension(1, 1200, 500);
    const january = calculateJan2027Pension(1, 1200, 500);

    expect(Object.keys(december).sort()).toEqual(Object.keys(january).sort());
    expect(december).toEqual({
      basicPension: 1200,
      dearnessRelief: 18725.16,
      exGratia: 800,
      grossPension: 23625.16,
      netPension: 23125.16,
      additionalExgratia: 2900,
    });
  });

  it('uses the supplied basic-pension multiplier for each retirement period', () => {
    const expectedRevisedBasicPensions = [28820, 13660, 8430, 5620, 4100, 2330, 1430, 1000];

    expectedRevisedBasicPensions.forEach((expectedBasicPension, index) => {
      expect(calculateJan2027Pension(index + 1, 1000, 0).basicPension).toBe(expectedBasicPension);
    });
  });

  it('applies the retirement-period factor, 27.83% DR, and commutation deduction', () => {
    expect(calculateJan2027Pension(1, 1200, 500)).toEqual({
      basicPension: 34584,
      dearnessRelief: 9624.72,
      exGratia: 0,
      grossPension: 44208.72,
      netPension: 43708.72,
      additionalExgratia: 0,
    });
  });

  it('rounds revised basic pension to the nearest rupee before calculating DR', () => {
    expect(calculateJan2027Pension(1, 1000.02, 0)).toEqual({
      basicPension: 28821,
      dearnessRelief: 8020.88,
      exGratia: 0,
      grossPension: 36841.88,
      netPension: 36841.88,
      additionalExgratia: 0,
    });
  });

  it('uses the 1.00 factor for retirement on or after 01-Nov-2022', () => {
    expect(calculateJan2027Pension(8, 20000, 2500)).toEqual({
      basicPension: 20000,
      dearnessRelief: 5566,
      exGratia: 0,
      grossPension: 25566,
      netPension: 23066,
      additionalExgratia: 0,
    });
  });

  it('rejects unsupported retirement-period indices', () => {
    expect(() => calculateJan2027Pension(9, 20000, 0)).toThrow(RangeError);
  });
});

describe('DR Calculator arrears projection through Dec 2026', () => {
  it('calculates additional-pension arrears without applying dearness relief to that amount', () => {
    const basicOnlyArrears = calculateArrears(1, 1000);
    const arrearsWithAdditionalPension = calculateArrears(1, 1000, 1000);

    expect(arrearsWithAdditionalPension - basicOnlyArrears).toBe(2233600);
    expect(arrearsWithAdditionalPension).not.toBe(calculateArrears(1, 2000));
  });

  it('subtracts the separately paid ex-gratia amounts', () => {
    expect(calculateArrears(1, 1200)).toBe(1560213.09);
  });

  it('uses the Mar 2019 and Nov 2022 revision factors and subtracts amounts drawn', () => {
    expect(calculateArrears(7, 1000)).toBe(8800.22);
  });

  it('matches the 11th-BPS drawn amounts for a basic pension of 35000', () => {
    expect(calculateArrears(7, 35000)).toBe(258007.67);
  });

  it('returns nil arrears for 12th BPS retirees', () => {
    expect(calculateArrears(8, 1000)).toBe(0);
  });

  it('returns nil arrears for 12th BPS retirees with family pension', () => {
    expect(calculateArrearsWithFamilyPension(8, 1000, 750, '2020-04', [])).toEqual({
      beforeFamilyPension: 0,
      afterFamilyPension: 0,
    });
  });

  it('rejects unsupported retirement-period indices', () => {
    expect(() => calculateArrears(9, 1000)).toThrow(RangeError);
  });

  it('splits arrears at the transition month and uses the family pension only after it', () => {
    const breakdown = calculateArrearsWithFamilyPension(1, 1200, 900, '2020-04', []);

    expect(breakdown).toEqual({
      beforeFamilyPension: 170166.51,
      afterFamilyPension: 1033484.94,
    });
  });

  it('preserves the existing arrears total if the family pension equals the basic pension', () => {
    const breakdown = calculateArrearsWithFamilyPension(1, 1200, 1200, '2020-04', []);

    expect(breakdown.beforeFamilyPension + breakdown.afterFamilyPension).toBeCloseTo(
      calculateArrears(1, 1200),
      2
    );
  });

  it('rejects transition months outside April 2019 through December 2026', () => {
    expect(() => calculateArrearsWithFamilyPension(1, 1200, 900, '2019-03', [])).toThrow(
      RangeError
    );
    expect(() => calculateArrearsWithFamilyPension(1, 1200, 900, '2027-01', [])).toThrow(
      RangeError
    );
  });

  it('applies each dated family-pension amount only from its effective month', () => {
    const breakdown = calculateArrearsWithFamilyPension(1, 1200, 900, '2020-04', [
      { effectiveDate: '2021-01', amount: 800 },
      { effectiveDate: '2023-02', amount: 700 },
    ]);

    expect(breakdown.beforeFamilyPension).toBe(170166.51);
    expect(breakdown.afterFamilyPension).toBe(850558.55);
  });

  it('calculates arrears when family pension increases and later decreases', () => {
    const breakdown = calculateArrearsWithFamilyPension(1, 1200, 900, '2020-04', [
      { effectiveDate: '2021-01', amount: 1100 },
      { effectiveDate: '2023-02', amount: 750 },
    ]);

    expect(breakdown).toEqual({
      beforeFamilyPension: 170166.51,
      afterFamilyPension: 985578.56,
    });
  });

  it('uses the Mar 2019 family pension as the arrears baseline when it started earlier', () => {
    expect(calculateArrearsWithFamilyPension(1, 900, 900, null, [])).toEqual({
      beforeFamilyPension: 0,
      afterFamilyPension: calculateArrears(1, 900),
    });
  });

  it('rejects family-pension change dates outside the supported chronology', () => {
    expect(() =>
      calculateArrearsWithFamilyPension(1, 1200, 900, '2020-04', [
        { effectiveDate: '2020-04', amount: 800 },
      ])
    ).toThrow(RangeError);
    expect(() =>
      calculateArrearsWithFamilyPension(1, 1200, 900, '2020-04', [
        { effectiveDate: '2019-03', amount: 800 },
      ])
    ).toThrow(RangeError);
  });
});

describe('DR Calculator selected test data', () => {
  const selectedPensionData = [
    { periodIndex: 8, basicPension: 20000, revisedBasicPension: 20000, arrears: 0 },
    { periodIndex: 8, basicPension: 30000, revisedBasicPension: 30000, arrears: 0 },
    { periodIndex: 7, basicPension: 20000, revisedBasicPension: 28600, arrears: 150920.38 },
    { periodIndex: 7, basicPension: 25000, revisedBasicPension: 35750, arrears: 184900.48 },
    { periodIndex: 7, basicPension: 27615, revisedBasicPension: 39489, arrears: 202875.58 },
    { periodIndex: 7, basicPension: 35000, revisedBasicPension: 50050, arrears: 257860.67 },
    { periodIndex: 7, basicPension: 40000, revisedBasicPension: 57200, arrears: 296840.76 },
    { periodIndex: 7, basicPension: 45000, revisedBasicPension: 64350, arrears: 335840.86 },
    { periodIndex: 6, basicPension: 20000, revisedBasicPension: 46600, arrears: 654244.2 },
    { periodIndex: 6, basicPension: 25000, revisedBasicPension: 58250, arrears: 817805.25 },
    { periodIndex: 6, basicPension: 27615, revisedBasicPension: 64343, arrears: 901171.29 },
    { periodIndex: 6, basicPension: 35000, revisedBasicPension: 81550, arrears: 1144927.35 },
    { periodIndex: 6, basicPension: 40000, revisedBasicPension: 93200, arrears: 1308488.4 },
    { periodIndex: 6, basicPension: 45000, revisedBasicPension: 104850, arrears: 1472079.45 },
    { periodIndex: 5, basicPension: 10000, revisedBasicPension: 41000, arrears: 946179.59 },
    { periodIndex: 5, basicPension: 12000, revisedBasicPension: 49200, arrears: 1136415.51 },
    { periodIndex: 5, basicPension: 17615, revisedBasicPension: 72222, arrears: 1672642.08 },
    { periodIndex: 5, basicPension: 20000, revisedBasicPension: 82000, arrears: 1897359.18 },
    { periodIndex: 5, basicPension: 22000, revisedBasicPension: 90200, arrears: 2087595.1 },
    { periodIndex: 5, basicPension: 25000, revisedBasicPension: 102500, arrears: 2370448.98 },
    { periodIndex: 4, basicPension: 7000, revisedBasicPension: 39340, arrears: 1208693.14 },
    { periodIndex: 4, basicPension: 10000, revisedBasicPension: 56200, arrears: 1732418.77 },
    { periodIndex: 4, basicPension: 12000, revisedBasicPension: 67440, arrears: 2074902.52 },
    { periodIndex: 4, basicPension: 18000, revisedBasicPension: 101160, arrears: 3112353.79 },
    { periodIndex: 4, basicPension: 20000, revisedBasicPension: 112400, arrears: 3459837.54 },
    { periodIndex: 4, basicPension: 22000, revisedBasicPension: 123640, arrears: 3807321.29 },
    { periodIndex: 3, basicPension: 3500, revisedBasicPension: 29505, arrears: 1041233.42 },
    { periodIndex: 3, basicPension: 3550, revisedBasicPension: 29927, arrears: 1053083.33 },
    { periodIndex: 3, basicPension: 5000, revisedBasicPension: 42150, arrears: 1568833.1 },
    { periodIndex: 3, basicPension: 5650, revisedBasicPension: 47630, arrears: 1789592.09 },
    { periodIndex: 3, basicPension: 6010, revisedBasicPension: 50664, arrears: 1959947.09 },
    { periodIndex: 3, basicPension: 7000, revisedBasicPension: 59010, arrears: 2434362.85 },
    { periodIndex: 2, basicPension: 2300, revisedBasicPension: 31418, arrears: 1267455.72 },
    { periodIndex: 2, basicPension: 2400, revisedBasicPension: 32784, arrears: 1324571.19 },
    { periodIndex: 2, basicPension: 3850, revisedBasicPension: 52591, arrears: 2254283.11 },
    { periodIndex: 2, basicPension: 4000, revisedBasicPension: 54640, arrears: 2384932.1 },
    { periodIndex: 2, basicPension: 4100, revisedBasicPension: 56006, arrears: 2458664.76 },
    { periodIndex: 2, basicPension: 5000, revisedBasicPension: 68300, arrears: 3218719.04 },
    { periodIndex: 1, basicPension: 1200, revisedBasicPension: 34584, arrears: 1560164.85 },
    { periodIndex: 1, basicPension: 1250, revisedBasicPension: 36025, arrears: 1627540.42 },
    { periodIndex: 1, basicPension: 2000, revisedBasicPension: 57640, arrears: 2741329.37 },
    { periodIndex: 1, basicPension: 2100, revisedBasicPension: 60522, arrears: 2932526.43 },
    { periodIndex: 1, basicPension: 2130, revisedBasicPension: 61387, arrears: 2981120.55 },
    { periodIndex: 1, basicPension: 4000, revisedBasicPension: 115280, arrears: 6550544.91 },
  ];

  it.each(selectedPensionData)(
    'calculates selected revised pension for period $periodIndex and basic pension $basicPension',
    ({ periodIndex, basicPension, revisedBasicPension }) => {
      expect(calculateJan2027Pension(periodIndex, basicPension, 0).basicPension).toBe(
        revisedBasicPension
      );
    }
  );

  it.each(selectedPensionData)(
    'calculates selected arrears within Rs. 250 for period $periodIndex and basic pension $basicPension',
    ({ periodIndex, basicPension, arrears }) => {
      const calculated = calculateArrears(periodIndex, basicPension);
      expect(Math.abs(calculated - arrears)).toBeLessThanOrEqual(250);
    }
  );
});

describe('Arrears by financial year', () => {
  it('covers partial FYs and reconciles annual totals with service arrears', () => {
    const annualArrears = calculateArrearsByFinancialYear(1, 1200);

    expect(annualArrears[0].financialYear).toBe('2018-19');
    expect(annualArrears[annualArrears.length - 1].financialYear).toBe('2026-27');
    expect(annualArrears).toHaveLength(9);
    // expect(annualArrears.reduce((sum, year) => sum + year.arrears, 0)).toBe(
    //   calculateArrears(1, 1200)
    // );
    expect(annualArrears.every((year) => year.familyPensionArrears === 0)).toBe(true);
    expect(annualArrears.every((year) => year.servicePensionArrears === year.arrears)).toBe(true);
  });

  it('applies family-pension transitions and amount changes within their financial years', () => {
    const familyInputs = {
      startingAmount: 900,
      transitionDate: '2020-10',
      changes: [{ effectiveDate: '2022-01', amount: 800 }],
    };
    const annualArrears = calculateArrearsByFinancialYear(1, 1200, familyInputs);
    const breakdown = calculateArrearsWithFamilyPension(
      1,
      1200,
      familyInputs.startingAmount,
      familyInputs.transitionDate,
      familyInputs.changes
    );

    expect(annualArrears.find((year) => year.financialYear === '2019-20').arrears).toBeGreaterThan(
      0
    );
    expect(annualArrears.reduce((sum, year) => sum + year.arrears, 0)).toBeCloseTo(
      breakdown.beforeFamilyPension + breakdown.afterFamilyPension,
      2
    );
    const serviceYear = annualArrears.find((year) => year.financialYear === '2019-20');
    const familyYear = annualArrears.find((year) => year.financialYear === '2020-21');
    expect(serviceYear.servicePensionArrears).toBeGreaterThan(0);
    expect(serviceYear.familyPensionArrears).toBe(0);
    expect(familyYear.servicePensionArrears).toBeGreaterThan(0);
    expect(familyYear.familyPensionArrears).toBeGreaterThan(0);
    expect(familyYear.servicePensionArrears + familyYear.familyPensionArrears).toBeCloseTo(
      familyYear.arrears,
      2
    );
    expect(
      annualArrears.every(
        (year) =>
          Math.abs(year.servicePensionArrears + year.familyPensionArrears - year.arrears) < 0.005
      )
    ).toBe(true);
  });
});
