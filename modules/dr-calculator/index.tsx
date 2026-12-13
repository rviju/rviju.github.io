import FullPageForm from '@/components/full-page-forms/FullPageForm';
import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import siteMetadata from '@/data/siteMetadata';
import { useCallback, useState } from 'react';
import { BasicPensionFrame } from './components/BasicPensionFrame';
import { CommutationsFrame } from './components/CommutationsFrame';
import { FamilyPensionFrame } from './components/FamilyPensionFrame';
import { Result } from './components/Result';
import { RetirementYearFrame } from './components/RetirementYearFrame';
import { createResetAction, useDrReducer } from './reducer';

function DrCalculator() {
  const [showForm, setShowForm] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const [formState, dispatch] = useDrReducer();

  const onSubmit = useCallback(() => {
    setShowForm(false);
    setShowResult(true);
  }, []);
  return (
    <>
      <PageSEO
        title={`Pension Revision Calculator - ${siteMetadata.author}`}
        description={appsData[1].description}
      />
      <div className="">
        <div className="pt-6 pb-8 space-y-2 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
            Pension Revision Calculator
          </h1>
          {!showResult && !showForm && (
            <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
              Compare your pension through Dec 2026 with the projected pension effective Jan 2027,
              including dearness relief, gross pension and net pension.
            </p>
          )}
        </div>
        <div className="">
          {showForm && (
            <FullPageForm
              onSubmit={onSubmit}
              onClose={() => {
                setShowForm(false);
                setShowResult(false);
                dispatch(createResetAction());
              }}
              className="text-black bg-white dark:bg-gray-900 dark:text-white text-4xl"
            >
              <BasicPensionFrame value={formState.basicPension} dispatch={dispatch} />
              <RetirementYearFrame
                value={formState.retirementYearIndex}
                options={formState.yearOptions}
                dispatch={dispatch}
              />
              <FamilyPensionFrame
                transition={formState.familyPensionTransition}
                transitionDate={formState.familyPensionDate}
                familyPension={formState.familyPension}
                dispatch={dispatch}
              />
              {formState.familyPensionTransition.value !== 'yes' && (
                <CommutationsFrame value={formState.commutation} dispatch={dispatch} />
              )}
            </FullPageForm>
          )}
          {showResult && formState.drCalculated && formState.dec2026 && formState.jan2027 && (
            <Result
              retirementYear={formState.yearOptions[formState.retirementYearIndex - 1]}
              commutation={
                formState.familyPensionTransition.value === 'yes'
                  ? 0
                  : parseFloat(formState.commutation.value)
              }
              dec2026={formState.dec2026}
              jan2027={formState.jan2027}
              arrears={formState.jan2027.arrears}
              arrearsBreakdown={formState.arrearsBreakdown}
              transitionDate={formState.familyPensionDate.value}
              pensionLabel={
                formState.familyPensionTransition.value === 'yes'
                  ? `Family pension from ${formState.familyPensionDate.value}`
                  : 'Basic pension at the time of retirement'
              }
              pensionAmount={
                formState.familyPensionTransition.value === 'yes'
                  ? formState.familyPension.value
                  : formState.basicPension.value
              }
              locale="EN-IN"
            />
          )}
          {!showForm && (
            <div className="w-full flex justify-center pt-4">
              <button type="button" className="primary-button" onClick={() => setShowForm(true)}>
                {showResult ? 'Re-Calculate' : 'Calculate'}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export { DrCalculator };
