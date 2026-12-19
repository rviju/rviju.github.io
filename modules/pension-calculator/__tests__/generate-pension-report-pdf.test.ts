/** @jest-environment node */

import { createPensionReportPdf } from '../generate-pension-report-pdf';

describe('pension report PDF', () => {
  it('continues onto a second A4 landscape page when the family-pension history fills page one', () => {
    const pdf = createPensionReportPdf(
      {
        retirementYear: 'Between 01-Nov-2017 and 31-Oct-2022',
        commutation: 0,
        isFamilyPension: true,
        dec2026: {
          basicPension: 25000,
          dearnessRelief: 12000,
          exGratia: 800,
          additionalExgratia: 1000,
          grossPension: 38800,
          netPension: 38800,
        },
        jan2027: {
          basicPension: 30000,
          dearnessRelief: 9000,
          exGratia: 0,
          additionalExgratia: 0,
          grossPension: 39000,
          netPension: 39000,
          arrears: 100000,
        },
        arrears: 100000,
        arrearsBreakdown: {
          beforeFamilyPension: 25000,
          afterFamilyPension: 75000,
        },
        arrearsByFinancialYear: Array.from({ length: 9 }, (_, index) => ({
          financialYear: `${2018 + index}-${String(19 + index).slice(-2)}`,
          arrears: 10000 + index * 1000,
          servicePensionArrears: index < 2 ? 10000 + index * 1000 : 0,
          familyPensionArrears: index < 2 ? 0 : 10000 + index * 1000,
        })),
        reportInputs: {
          pensionType: 'family',
          retirementCategory: '',
          basicPension: '25000',
          retirementPeriod: 'Between 01-Nov-2017 and 31-Oct-2022',
          commutation: '0',
          familyPensionPeriod: 'after',
          familyPensionDate: '2019-04',
          familyPensionStartingAmount: '15000',
          familyPensionChanges: Array.from({ length: 92 }, (_, index) => {
            const monthIndex = index + 4;
            const year = 2019 + Math.floor(monthIndex / 12);
            const month = String((monthIndex % 12) + 1).padStart(2, '0');
            return { effectiveDate: `${year}-${month}`, amount: String(15000 + index * 100) };
          }),
        },
        transitionDate: '2019-04',
      },
      new Date('2026-12-19T12:00:00.000Z')
    );

    expect(pdf.getNumberOfPages()).toBe(2);
    expect(pdf.internal.pageSize.getWidth()).toBeCloseTo(297, 0);
    expect(pdf.internal.pageSize.getHeight()).toBeCloseTo(210, 0);
    expect(pdf.internal.pages.flat().join('\n')).toContain(
      'independent educational resource by Vijayaraghavan R'
    );
  });

  it.each([
    ['officer', 'Retired Officer', '5th BPS Period: 01.01.1986 - 30.06.1993'],
    ['awardStaff', 'Retired Award Staff', '5th BPS Period: 01.01.1986 - 31.10.1992'],
  ] as const)(
    'includes the %s category and BPS period in a service-pension PDF',
    (retirementCategory, categoryLabel, retirementPeriod) => {
      const pdf = createPensionReportPdf(
        {
          retirementYear: retirementPeriod,
          commutation: 0,
          isFamilyPension: false,
          dec2026: {
            basicPension: 10000,
            dearnessRelief: 0,
            exGratia: 0,
            additionalExgratia: 0,
            grossPension: 10000,
            netPension: 10000,
          },
          jan2027: {
            basicPension: 11000,
            dearnessRelief: 0,
            exGratia: 0,
            additionalExgratia: 0,
            grossPension: 11000,
            netPension: 11000,
            arrears: 0,
          },
          arrears: 0,
          arrearsBreakdown: null,
          arrearsByFinancialYear: [],
          reportInputs: {
            pensionType: 'service',
            retirementCategory,
            basicPension: '10000',
            retirementPeriod,
            commutation: '0',
            familyPensionPeriod: '',
            familyPensionDate: '',
            familyPensionStartingAmount: '',
            familyPensionChanges: [],
          },
          transitionDate: '',
        },
        new Date('2026-12-19T12:00:00.000Z')
      );
      const pdfText = pdf.internal.pages.flat().join('\n');

      expect(pdfText).toContain(categoryLabel);
      expect(pdfText).toContain(retirementPeriod);
    }
  );
});
