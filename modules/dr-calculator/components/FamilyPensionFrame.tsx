import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import NumberInWords from '@/components/NumberInWords';
import { RupeeField } from '@/components/RupeeField';
import { Dispatch, useCallback, useState } from 'react';
import {
  createFamilyPensionChangedAction,
  createFamilyPensionDateChangedAction,
  createFamilyPensionPeriodChangedAction,
} from '../reducer';
import { DrActionPayLoad, Field } from '../types';

type FamilyPensionFrameProps = {
  period: Field<'before' | 'after' | ''>;
  transitionDate: Field<string>;
  familyPension: Field<string>;
  dispatch: Dispatch<DrActionPayLoad>;
};

function FamilyPensionFrame({
  period,
  transitionDate,
  familyPension,
  dispatch,
}: FamilyPensionFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return (
      period.isValid &&
      (period.value === 'before' || (transitionDate.isValid && familyPension.isValid))
    );
  }, [period, transitionDate.isValid, familyPension.isValid]);

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          Did you move to family pension before or after Mar 2019?
        </div>
        <div className="mt-5 flex gap-6 text-xl">
          {(['before', 'after'] as const).map((answer) => (
            <label key={answer} className="flex items-center gap-2">
              <input
                type="radio"
                name="family-pension-period"
                value={answer}
                checked={period.value === answer}
                onChange={() => dispatch(createFamilyPensionPeriodChangedAction(answer))}
              />
              {answer === 'before' ? 'Before Mar 2019' : 'After Mar 2019'}
            </label>
          ))}
        </div>
        {period.value === 'after' && (
          <div className="mt-6 space-y-5">
            <label className="block text-xl">
              When did you move to family pension?
              <input
                className="mt-3 block w-full bg-transparent border-0 border-b-2 text-xl border-green-500 focus:border-green-600 focus:ring-0"
                type="month"
                min="2019-04"
                max="2026-12"
                value={transitionDate.value}
                onChange={(event) =>
                  dispatch(createFamilyPensionDateChangedAction(event.target.value))
                }
              />
            </label>
            {transitionDate.isValid === false && showError && (
              <ErrorField>{transitionDate.error}</ErrorField>
            )}
            <div className="text-xl">Present family pension (without DR and ex-gratia)</div>
            <RupeeField
              value={familyPension.value}
              onChange={(value) => dispatch(createFamilyPensionChangedAction(value))}
            />
            <NumberInWords className="text-lg font-extralight mt-5" value={familyPension.value} />
            {familyPension.isValid === false && showError && (
              <ErrorField>{familyPension.error}</ErrorField>
            )}
          </div>
        )}
        {period.isValid === false && showError && (
          <ErrorField>Please select before or after Mar 2019</ErrorField>
        )}
      </>
    </Frame>
  );
}

export { FamilyPensionFrame };
