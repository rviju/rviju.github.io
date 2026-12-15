import FullPageForm from '@/components/full-page-forms/FullPageForm';
import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import siteMetadata from '@/data/siteMetadata';
import { useCallback, useState } from 'react';
import { BasicPensionFrame } from './components/BasicPensionFrame';
import { CommutationsFrame } from './components/CommutationsFrame';
import { FamilyPensionFrame } from './components/FamilyPensionFrame';
import { PensionTypeFrame } from './components/PensionTypeFrame';
import { Result } from './components/Result';
import { RetirementYearFrame } from './components/RetirementYearFrame';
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

  return (
    <>
      <PageSEO
        title={`Pension Revision Calculator - ${siteMetadata.author}`}
        description={pensionAppDescription}
      />
      <div className="">
        <div className="pt-6 pb-8 space-y-2 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
            Pension Revision Calculator (Updated on 15 Dec 2026)
          </h1>
          {!showResult && !showForm && (
            <p className="text-lg leading-7 text-gray-500">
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
              stepCount={4}
              className="text-black bg-white"
            >
              <PensionTypeFrame value={formState.pensionType} dispatch={dispatch} />
              {formState.pensionType.value === 'family' && (
                <FamilyPensionFrame
                  period={formState.familyPensionPeriod}
                  transitionDate={formState.familyPensionDate}
                  familyPension={formState.familyPension}
                  dispatch={dispatch}
                />
              )}
              <BasicPensionFrame
                label={
                  formState.pensionType.value === 'family' &&
                  formState.familyPensionPeriod.value === 'before'
                    ? 'Family pension as on Mar 2019'
                    : 'Pension at the time of retirement'
                }
                value={formState.basicPension}
                dispatch={dispatch}
              />
              <RetirementYearFrame
                value={formState.retirementYearIndex}
                options={formState.yearOptions}
                dispatch={dispatch}
              />
              {formState.pensionType.value === 'service' && (
                <CommutationsFrame value={formState.commutation} dispatch={dispatch} />
              )}
            </FullPageForm>
          )}
          {showResult && formState.drCalculated && formState.dec2026 && formState.jan2027 && (
            <Result
              retirementYear={formState.yearOptions[formState.retirementYearIndex - 1]}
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
              transitionDate={formState.familyPensionDate.value}
              pensionLabel={
                formState.pensionType.value === 'family'
                  ? formState.familyPensionPeriod.value === 'after'
                    ? 'Present family pension (without DR and ex-gratia)'
                    : 'Family pension as on Mar 2019'
                  : 'Pension at the time of retirement'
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
