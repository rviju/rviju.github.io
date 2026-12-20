import FullPageForm from '@/components/full-page-forms/FullPageForm';
import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import siteMetadata from '@/data/siteMetadata';
import { useCallback, useState } from 'react';
import { BasicPensionFrame } from './components/BasicPensionFrame';
import { CommutationsFrame } from './components/CommutationsFrame';
import { FamilyPensionFrame } from './components/FamilyPensionFrame';
import { FamilyPensionHistoryFrame } from './components/FamilyPensionHistoryFrame';
import { PensionTypeFrame } from './components/PensionTypeFrame';
import { Result } from './components/Result';
import { RetirementCategoryFrame } from './components/RetirementCategoryFrame';
import { formatPensionCalculatorLastUpdatedDate } from './config';
import { createResetAction, useDrReducer } from './reducer';

const pensionAppDescription =
  appsData.find((app) => app.href === '/apps/pension-calculator')?.description ??
  'Pension revision calculator and dearness relief estimation tool.';

function DrCalculator() {
  const [showForm, setShowForm] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const [formState, dispatch] = useDrReducer();

  const onSubmit = useCallback(() => {
    setShowForm(false);
    setShowResult(true);
  }, []);

  const onRecalculate = useCallback(() => {
    setShowResult(false);
    setShowForm(true);
  }, []);

  return (
    <>
      <PageSEO
        title={`${
          showResult ? 'Pension Revision and Arrears Report' : 'Pension Revision Calculator'
        } - ${siteMetadata.author}`}
        description={pensionAppDescription}
      />
      {!showResult && (
        <div className="pt-6 pb-8 space-y-2 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
            Pension Revision Calculator (Updated on {formatPensionCalculatorLastUpdatedDate()})
          </h1>
          {!showForm && (
            <p className="text-lg leading-7 text-gray-500">
              Enter pension details to generate a report with revised pension, financial-year
              arrears, and a chart. Download the report as a copyable PDF.
            </p>
          )}
        </div>
      )}
      <div>
        {showForm && (
          <FullPageForm
            onSubmit={onSubmit}
            onClose={() => {
              setShowForm(false);
              setShowResult(false);
              dispatch(createResetAction());
            }}
            className="text-black bg-white"
          >
            <PensionTypeFrame value={formState.pensionType} dispatch={dispatch} />
            {(formState.pensionType.value === 'service' ||
              formState.pensionType.value === 'family') && (
              <RetirementCategoryFrame
                value={formState.retirementCategory}
                retirementYearIndex={formState.retirementYearIndex}
                yearOptions={formState.yearOptions}
                dispatch={dispatch}
                pensionType={formState.pensionType.value}
              />
            )}
            {formState.pensionType.value === 'family' && (
              <FamilyPensionFrame
                period={formState.familyPensionPeriod}
                transitionDate={formState.familyPensionDate}
                dispatch={dispatch}
              />
            )}
            {formState.pensionType.value === 'family' && (
              <FamilyPensionHistoryFrame
                period={formState.familyPensionPeriod}
                transitionDate={formState.familyPensionDate}
                startingAmount={formState.familyPensionStartingAmount}
                changes={formState.familyPensionChanges}
                dispatch={dispatch}
              />
            )}
            {(formState.pensionType.value === 'service' ||
              (formState.pensionType.value === 'family' &&
                formState.familyPensionPeriod.value === 'after')) && (
              <BasicPensionFrame
                label="Staff Pension at the time of retirement"
                value={formState.basicPension}
                pensionType={formState.pensionType.value}
                additionalPensionChoice={
                  formState.pensionType.value === 'service' ||
                  (formState.pensionType.value === 'family' &&
                    formState.familyPensionPeriod.value === 'after')
                    ? formState.additionalPensionChoice
                    : undefined
                }
                additionalPension={
                  formState.pensionType.value === 'service' ||
                  (formState.pensionType.value === 'family' &&
                    formState.familyPensionPeriod.value === 'after')
                    ? formState.additionalPension
                    : undefined
                }
                dispatch={dispatch}
              />
            )}
            {formState.pensionType.value === 'service' && (
              <CommutationsFrame value={formState.commutation} dispatch={dispatch} />
            )}
          </FullPageForm>
        )}
        {showResult && formState.drCalculated && formState.dec2026 && formState.jan2027 && (
          <div className="pt-6 pb-8">
            <Result
              retirementYear={formState.yearOptions[formState.retirementYearIndex - 1]}
              retirementYearIndex={formState.retirementYearIndex}
              commutation={
                formState.pensionType.value === 'family'
                  ? 0
                  : parseFloat(formState.commutation.value)
              }
              isFamilyPension={formState.pensionType.value === 'family'}
              dec2026={formState.dec2026}
              jan2027={formState.jan2027}
              arrears={formState.jan2027.arrears}
              arrearsBreakdown={formState.arrearsBreakdown}
              reportInputs={{
                pensionType: formState.pensionType.value === 'family' ? 'family' : 'service',
                retirementCategory: formState.retirementCategory.value,
                basicPension: formState.basicPension.value,
                additionalPensionChoice: formState.additionalPensionChoice.value,
                additionalPension:
                  formState.additionalPensionChoice.value === 'yes'
                    ? formState.additionalPension.value
                    : '0',
                retirementPeriod: formState.yearOptions[formState.retirementYearIndex - 1],
                commutation: formState.commutation.value,
                familyPensionPeriod: formState.familyPensionPeriod.value,
                familyPensionDate: formState.familyPensionDate.value,
                familyPensionStartingAmount: formState.familyPensionStartingAmount.value,
                familyPensionChanges: formState.familyPensionChanges.map((change) => ({
                  effectiveDate: change.effectiveDate.value,
                  amount: change.amount.value,
                })),
              }}
              transitionDate={formState.familyPensionDate.value}
              locale="EN-IN"
              onRecalculate={onRecalculate}
            />
          </div>
        )}
        {!showForm && !showResult && (
          <div className="w-full flex justify-center pt-4">
            <button type="button" className="primary-button" onClick={() => setShowForm(true)}>
              Calculate
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export { DrCalculator };
