import {
  calculateArrears,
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
  it('subtracts the separately paid ex-gratia amounts', () => {
    expect(calculateArrears(1, 1200)).toBe(1560165.21);
  });

  it('uses the Mar 2019 and Nov 2022 revision factors and subtracts amounts drawn', () => {
    expect(calculateArrears(7, 1000)).toBe(8796.02);
  });

  it('matches the 11th-BPS drawn amounts for a basic pension of 35000', () => {
    expect(calculateArrears(7, 35000)).toBe(257860.67);
  });

  it('returns nil arrears for 12th BPS retirees', () => {
    expect(calculateArrears(8, 1000)).toBe(0);
  });

  it('returns nil arrears for 12th BPS retirees with family pension', () => {
    expect(calculateArrearsWithFamilyPension(8, 1000, 750, '2020-04')).toEqual({
      beforeFamilyPension: 0,
      afterFamilyPension: 0,
    });
  });

  it('rejects unsupported retirement-period indices', () => {
    expect(() => calculateArrears(9, 1000)).toThrow(RangeError);
  });

  it('splits arrears at the transition month and uses the family pension only after it', () => {
    const breakdown = calculateArrearsWithFamilyPension(1, 1200, 900, '2020-04');

    expect(breakdown).toEqual({
      beforeFamilyPension: 164054.85,
      afterFamilyPension: 1038032.77,
    });
  });

  it('preserves the existing arrears total if the family pension equals the basic pension', () => {
    const breakdown = calculateArrearsWithFamilyPension(1, 1200, 1200, '2020-04');

    expect(breakdown.beforeFamilyPension + breakdown.afterFamilyPension).toBeCloseTo(
      calculateArrears(1, 1200),
      2
    );
  });

  it('rejects transition months outside April 2019 through December 2026', () => {
    expect(() => calculateArrearsWithFamilyPension(1, 1200, 900, '2019-03')).toThrow(RangeError);
    expect(() => calculateArrearsWithFamilyPension(1, 1200, 900, '2027-01')).toThrow(RangeError);
  });
});
