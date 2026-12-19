import { jsPDF } from 'jspdf';
import { formatIstDateTime } from './get-utc-time';
import {
  ArrearsBreakdown,
  FinancialYearArrears,
  Jan2027PensionResult,
  PensionPeriodResult,
  PensionReportInputs,
} from './types';

type PensionReportPdfOptions = {
  retirementYear: string;
  commutation: number;
  isFamilyPension: boolean;
  dec2026: PensionPeriodResult;
  jan2027: Jan2027PensionResult;
  arrears: number;
  arrearsBreakdown: ArrearsBreakdown | null;
  arrearsByFinancialYear: FinancialYearArrears[];
  reportInputs: PensionReportInputs;
  transitionDate: string;
};

const disclaimerText =
  'Disclaimer: Arrear calculation for the entire arrears period is based on certain assumptions and prepared on a best-efforts basis for information purposes only. The actual amount may vary based on IBA/bank guidelines and circulars. In case of any difference or discrepancy, users should follow the official bank circulars and calculations.\n' +
  'Site disclaimer: This is an independent educational resource by Vijayaraghavan R (Retired IOBian), and is not an official publication of Indian Overseas Bank or IBA. The information is provided for general educational purposes only. Regulations, rates and procedures may change; verify the current position and your individual circumstances with the concerned bank or relevant authority before acting.\n' +
  'The owners/authors/publishers do not assume any responsibility for actions or non-actions taken by people who have read the content and no one shall be entitled to claim for detrimental reliance based upon any information provided or expressed herein. Your use of any information provided herein does not constitute any type of contractual relationship between yourself and the providers of this information. The owners/authors/publishers hereby disclaim all responsibility and liability for all use of any information in this material.';

function formatCurrency(value: number) {
  return `₹ ${value.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

let embeddedRegularFontBase64: string | null = null;
let embeddedBoldFontBase64: string | null = null;
let activePdfFont = 'helvetica';

async function arrayBufferToBase64(arrayBuffer: ArrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function loadEmbeddedPdfFonts(pdf: jsPDF) {
  if (typeof window === 'undefined') return;
  if (!embeddedRegularFontBase64 || !embeddedBoldFontBase64) {
    const [regularResponse, boldResponse] = await Promise.all([
      fetch('/static/fonts/DejaVuSans.ttf'),
      fetch('/static/fonts/DejaVuSans-Bold.ttf'),
    ]);
    if (!regularResponse.ok || !boldResponse.ok) {
      throw new Error('Unable to load the embedded PDF fonts.');
    }

    [embeddedRegularFontBase64, embeddedBoldFontBase64] = await Promise.all([
      arrayBufferToBase64(await regularResponse.arrayBuffer()),
      arrayBufferToBase64(await boldResponse.arrayBuffer()),
    ]);
  }
  pdf.addFileToVFS('DejaVuSans.ttf', embeddedRegularFontBase64);
  pdf.addFont('DejaVuSans.ttf', 'DejaVuSans', 'normal');
  pdf.addFileToVFS('DejaVuSans-Bold.ttf', embeddedBoldFontBase64);
  pdf.addFont('DejaVuSans-Bold.ttf', 'DejaVuSans', 'bold');
}

function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function drawField(pdf: jsPDF, label: string, value: string, x: number, y: number, width: number) {
  pdf.setFont(activePdfFont, 'normal');
  pdf.setFontSize(5.5);
  pdf.setTextColor(86, 97, 91);
  pdf.text(label, x, y, { maxWidth: width });
  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(6.6);
  pdf.setTextColor(31, 41, 55);
  pdf.text(value, x, y + 2.8, { maxWidth: width });
}

function drawValueRow(
  pdf: jsPDF,
  label: string,
  value: string,
  x: number,
  y: number,
  width: number
) {
  pdf.setFont(activePdfFont, 'normal');
  pdf.setFontSize(6.1);
  pdf.setTextColor(55, 65, 81);
  pdf.text(label, x, y, { maxWidth: width * 0.66 });
  pdf.setFont(activePdfFont, 'bold');
  pdf.text(value, x + width, y, { align: 'right' });
}

async function createPensionReportPdf(options: PensionReportPdfOptions, generatedAtUtc: Date) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  await loadEmbeddedPdfFonts(pdf);
  activePdfFont = typeof window === 'undefined' ? 'helvetica' : 'DejaVuSans';
  pdf.setFont(activePdfFont, 'normal');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pageWidth - margin * 2;

  pdf.setProperties({ title: 'Pension Revision and Arrears Report' });
  pdf.setCreationDate(generatedAtUtc);
  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(31, 41, 55);
  pdf.text('Pension Revision and Arrears Report', margin, 12);
  pdf.setFont(activePdfFont, 'normal');
  pdf.setFontSize(6.8);
  pdf.setTextColor(37, 99, 235);
  const sourceLine = `Generated from https://bankonviju.in on ${formatIstDateTime(generatedAtUtc)}`;
  pdf.textWithLink(sourceLine, margin, 17, {
    url: 'https://bankonviju.in',
  });
  pdf.setDrawColor(37, 99, 235);
  pdf.line(margin, 17.4, margin + pdf.getTextWidth(sourceLine), 17.4);
  pdf.setDrawColor(156, 163, 175);
  pdf.setTextColor(75, 85, 99);
  pdf.text(
    `Retirement period: ${options.retirementYear} | Calculation through December 2026`,
    margin,
    20
  );
  pdf.line(margin, 23, pageWidth - margin, 23);

  const inputTop = 26;
  const inputHeadingY = inputTop + 4;
  const fieldTop = inputTop + 9;
  const fieldWidth = (contentWidth - 12) / 3;
  const inputFields = [
    [
      'Pension type',
      options.reportInputs.pensionType === 'family' ? 'Family pension' : 'Service pension',
    ],
    ['Retirement period', options.retirementYear],
  ];

  if (options.reportInputs.pensionType === 'service') {
    inputFields.push(
      [
        'Retired as',
        {
          officer: 'Retired Officer',
          awardStaff: 'Retired Award Staff',
          '': 'Not selected',
        }[options.reportInputs.retirementCategory],
      ],
      ['Staff pension at retirement', formatCurrency(Number(options.reportInputs.basicPension))],
      [
        'Additional pension',
        options.reportInputs.additionalPensionChoice === 'yes'
          ? formatCurrency(Number(options.reportInputs.additionalPension))
          : formatCurrency(0),
      ],
      ['Monthly commutation deduction', formatCurrency(Number(options.reportInputs.commutation))]
    );
  } else {
    inputFields.push([
      'Family pension commenced',
      options.reportInputs.familyPensionPeriod === 'before'
        ? 'Before March 2019'
        : 'After March 2019',
    ]);
    if (options.reportInputs.familyPensionPeriod === 'after') {
      inputFields.push(
        ['Staff pension at retirement', formatCurrency(Number(options.reportInputs.basicPension))],
        [
          'Additional pension before family pension',
          options.reportInputs.additionalPensionChoice === 'yes'
            ? formatCurrency(Number(options.reportInputs.additionalPension))
            : formatCurrency(0),
        ],
        ['Family pension effective month', options.reportInputs.familyPensionDate]
      );
    }
    inputFields.push([
      options.reportInputs.familyPensionPeriod === 'before'
        ? 'Family pension as of March 2019'
        : 'Starting family pension',
      formatCurrency(Number(options.reportInputs.familyPensionStartingAmount)),
    ]);
  }

  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(31, 41, 55);
  pdf.text('PENSION DETAILS', margin + 2, inputHeadingY);
  inputFields.forEach(([label, value], index) => {
    const column = index % 3;
    const row = Math.floor(index / 3);
    drawField(
      pdf,
      label,
      value,
      margin + 2 + column * (fieldWidth + 4),
      fieldTop + row * 7,
      fieldWidth
    );
  });

  let inputBottom = fieldTop + Math.ceil(inputFields.length / 3) * 7;
  if (options.reportInputs.pensionType === 'family') {
    const changesHeadingY = inputBottom + 2;
    pdf.setFont(activePdfFont, 'bold');
    pdf.setFontSize(5.8);
    pdf.setTextColor(55, 65, 81);
    pdf.text(
      'Later family pension changes (effective month: new monthly amount)',
      margin + 2,
      changesHeadingY
    );
    const changes = options.reportInputs.familyPensionChanges;
    if (changes.length === 0) {
      pdf.setFont(activePdfFont, 'normal');
      pdf.text('None entered', margin + 2, changesHeadingY + 3);
      inputBottom = changesHeadingY + 5;
    } else {
      const columnWidth = (contentWidth - 8) / 4;
      const rowHeight = 2.8;
      changes.forEach((change, index) => {
        const column = index % 4;
        const row = Math.floor(index / 4);
        pdf.setFont(activePdfFont, 'normal');
        pdf.setFontSize(5.4);
        pdf.setTextColor(31, 41, 55);
        pdf.text(
          `${change.effectiveDate}: ${formatCurrency(Number(change.amount))}`,
          margin + 2 + column * (columnWidth + 2),
          changesHeadingY + 3 + row * rowHeight,
          { maxWidth: columnWidth }
        );
      });
      inputBottom = changesHeadingY + 3 + Math.ceil(changes.length / 4) * rowHeight;
    }
  }
  const inputBoxBottom = inputBottom + 2;
  pdf.setDrawColor(203, 213, 225);
  pdf.roundedRect(margin, inputTop, contentWidth, inputBoxBottom - inputTop, 1.5, 1.5);

  const disclaimerHeadingY = pageHeight - margin - 17;
  const financialYearCount = Math.max(options.arrearsByFinancialYear.length, 1);
  const getChartLayout = (top: number) => {
    const arrearsHeadingY = top + 51;
    const chartHeadingY = arrearsHeadingY + (options.arrearsBreakdown ? 16 : 11);
    const chartRowsTop = chartHeadingY + 9;
    const chartRowsBottom = chartRowsTop + (financialYearCount - 1) * 4 + 2;
    return { arrearsHeadingY, chartHeadingY, chartRowsTop, chartRowsBottom };
  };
  let lowerTop = inputBoxBottom + 4;
  let chartLayout = getChartLayout(lowerTop);
  if (chartLayout.chartRowsBottom > disclaimerHeadingY - 4) {
    pdf.addPage();
    pdf.setFont(activePdfFont, 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(31, 41, 55);
    pdf.text('Pension Revision and Arrears Report (continued)', margin, 12);
    pdf.setFont(activePdfFont, 'normal');
    pdf.setFontSize(6.8);
    pdf.setTextColor(75, 85, 99);
    pdf.text(`Retirement period: ${options.retirementYear}`, margin, 17);
    pdf.setDrawColor(156, 163, 175);
    pdf.line(margin, 20, pageWidth - margin, 20);
    lowerTop = 25;
    chartLayout = getChartLayout(lowerTop);
  }
  const { arrearsHeadingY, chartHeadingY, chartRowsTop } = chartLayout;

  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(31, 41, 55);
  pdf.text('REVISED PENSION', margin, lowerTop + 3);

  const subheadY = lowerTop + 8;
  const groupGap = 8;
  const groupWidth = (contentWidth - groupGap) / 2;
  const pensionTableLabelWidth = contentWidth * 0.5;
  const pensionTableValueWidth = (contentWidth - pensionTableLabelWidth) / 2;
  pdf.setFontSize(6.7);
  pdf.text('Pension component', margin, subheadY);
  pdf.text(
    'As on December 2026',
    margin + pensionTableLabelWidth + pensionTableValueWidth,
    subheadY,
    { align: 'right' }
  );
  pdf.text('Projected January 2027', margin + contentWidth, subheadY, { align: 'right' });
  const decRows = [
    [
      options.isFamilyPension ? 'Present family pension' : 'Staff pension at retirement',
      formatCurrency(options.dec2026.basicPension),
    ],
    ['Additional pension', formatCurrency(options.dec2026.additionalPension ?? 0)],
    ['Dearness relief', formatCurrency(options.dec2026.dearnessRelief)],
    ['Ex-gratia', formatCurrency(options.dec2026.exGratia)],
    ['Additional ex-gratia', formatCurrency(options.dec2026.additionalExgratia)],
    ['Gross pension', formatCurrency(options.dec2026.grossPension)],
    ['Net pension', formatCurrency(options.dec2026.netPension)],
  ];
  const janRows = [
    [
      options.isFamilyPension ? 'Revised family pension' : 'Revised basic pension',
      formatCurrency(options.jan2027.basicPension),
    ],
    ['Additional pension as revised', formatCurrency(options.jan2027.additionalPension ?? 0)],
    ['Dearness relief', formatCurrency(options.jan2027.dearnessRelief)],
    ['Ex-gratia', formatCurrency(options.jan2027.exGratia)],
    ['Additional ex-gratia', formatCurrency(options.jan2027.additionalExgratia)],
    ['Gross pension', formatCurrency(options.jan2027.grossPension)],
    ['Net pension', formatCurrency(options.jan2027.netPension)],
  ];
  const rowsTop = subheadY + 8;
  const decValueX = margin + pensionTableLabelWidth;
  const janValueX = decValueX + pensionTableValueWidth;
  decRows.forEach(([label, decValue], index) => {
    const y = rowsTop + index * 3.9;
    const [, janValue] = janRows[index];
    pdf.setFont(activePdfFont, 'normal');
    pdf.setFontSize(5.5);
    pdf.setTextColor(55, 65, 81);
    pdf.text(label, margin, y, { maxWidth: pensionTableLabelWidth - 2 });
    pdf.setFont(activePdfFont, 'bold');
    pdf.setTextColor(31, 41, 55);
    pdf.text(decValue, decValueX + pensionTableValueWidth - 2, y, { align: 'right' });
    pdf.text(janValue, janValueX + pensionTableValueWidth - 2, y, { align: 'right' });
  });
  pdf.setFont(activePdfFont, 'normal');
  pdf.setFontSize(5.5);
  pdf.setTextColor(75, 85, 99);
  pdf.text(
    `Monthly commutation: ${formatCurrency(options.commutation)}`,
    margin,
    rowsTop + decRows.length * 3.9 + 2
  );

  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(6.7);
  pdf.setTextColor(31, 41, 55);
  pdf.text('ARREARS', margin, arrearsHeadingY);
  pdf.text(
    `Total provisional arrears: ${formatCurrency(options.arrears)}`,
    margin,
    arrearsHeadingY + 5
  );
  if (options.arrearsBreakdown) {
    pdf.setFont(activePdfFont, 'normal');
    pdf.setFontSize(5.5);
    pdf.setTextColor(55, 65, 81);
    pdf.text(
      `Basic pension arrears (through ${formatMonth(
        previousMonth(options.transitionDate)
      )}): ${formatCurrency(options.arrearsBreakdown.beforeFamilyPension)}`,
      margin,
      arrearsHeadingY + 9
    );
    pdf.text(
      `Family pension arrears (from ${formatMonth(options.transitionDate)}): ${formatCurrency(
        options.arrearsBreakdown.afterFamilyPension
      )}`,
      margin,
      arrearsHeadingY + 12
    );
  }

  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(6.2);
  pdf.setTextColor(31, 41, 55);
  pdf.text('Arrears by financial year (April-March)', margin, chartHeadingY);
  const chartRight = margin + groupWidth;
  const legendY = chartHeadingY + 4;
  pdf.setFillColor(40, 107, 82);
  pdf.rect(chartRight - 52, legendY - 1.8, 2, 1.8, 'F');
  pdf.setFont(activePdfFont, 'normal');
  pdf.setFontSize(5.2);
  pdf.text('Service pension', chartRight - 49, legendY);
  if (options.isFamilyPension) {
    pdf.setFillColor(37, 99, 235);
    pdf.rect(chartRight - 29, legendY - 1.8, 2, 1.8, 'F');
    pdf.text('Family pension', chartRight - 26, legendY);
  }
  const chartRowHeight = Math.min(4, (disclaimerHeadingY - chartRowsTop - 2) / financialYearCount);
  const barX = margin + 22;
  const amountX = chartRight;
  const barWidth = groupWidth - 22 - 25;
  const maxYearlyArrears = Math.max(
    ...options.arrearsByFinancialYear.map((year) => year.arrears),
    0
  );
  options.arrearsByFinancialYear.forEach((year, index) => {
    const y = chartRowsTop + index * chartRowHeight;
    pdf.setFont(activePdfFont, 'normal');
    pdf.setFontSize(5.8);
    pdf.setTextColor(55, 65, 81);
    pdf.text(year.financialYear, margin, y);
    pdf.setFillColor(229, 231, 235);
    pdf.rect(barX, y - 1.8, barWidth, 1.8, 'F');
    const serviceWidth =
      maxYearlyArrears === 0 ? 0 : (year.servicePensionArrears / maxYearlyArrears) * barWidth;
    const familyWidth =
      maxYearlyArrears === 0 ? 0 : (year.familyPensionArrears / maxYearlyArrears) * barWidth;
    if (serviceWidth > 0) {
      pdf.setFillColor(40, 107, 82);
      pdf.rect(barX, y - 1.8, serviceWidth, 1.8, 'F');
    }
    if (familyWidth > 0) {
      pdf.setFillColor(37, 99, 235);
      pdf.rect(barX + serviceWidth, y - 1.8, familyWidth, 1.8, 'F');
    }
    pdf.setTextColor(31, 41, 55);
    pdf.text(formatCurrency(year.arrears), amountX, y, { align: 'right' });
  });

  pdf.setDrawColor(203, 213, 225);
  pdf.line(margin, disclaimerHeadingY - 2, pageWidth - margin, disclaimerHeadingY - 2);
  pdf.setFont(activePdfFont, 'bold');
  pdf.setFontSize(6.2);
  pdf.setTextColor(31, 41, 55);
  pdf.text('DISCLAIMERS', margin, disclaimerHeadingY + 1);
  pdf.setFont(activePdfFont, 'normal');
  pdf.setFontSize(5.2);
  pdf.setTextColor(55, 65, 81);
  const disclaimerLines = pdf.splitTextToSize(disclaimerText, contentWidth);
  pdf.text(disclaimerLines, margin, disclaimerHeadingY + 4, { lineHeightFactor: 0.95 });

  return pdf;
}

function previousMonth(value: string) {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 2, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

function formatIstDateForFilename(date: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const year = parts.find((part) => part.type === 'year')?.value;
  const month = parts.find((part) => part.type === 'month')?.value;
  const day = parts.find((part) => part.type === 'day')?.value;
  if (!year || !month || !day) {
    throw new Error('Unable to format the report generation date in IST.');
  }
  return `${year}-${month}-${day}`;
}

async function downloadPensionReportPdf(options: PensionReportPdfOptions, generatedAtUtc: Date) {
  const dateForFilename = formatIstDateForFilename(generatedAtUtc);
  (await createPensionReportPdf(options, generatedAtUtc)).save(
    `pension-revision-arrears-report-${dateForFilename}.pdf`
  );
}

export { createPensionReportPdf, downloadPensionReportPdf };
