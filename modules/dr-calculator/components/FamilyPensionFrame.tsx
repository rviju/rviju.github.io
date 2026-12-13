import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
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
        <Hint>
          Choose when the family pension began. If it began after March 2019, enter the month it
          started and the current family pension amount without DR or ex-gratia.
        </Hint>
        <fieldset className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base sm:text-lg">
          <legend className="sr-only">When did you move to family pension?</legend>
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
        </fieldset>
        {period.value === 'after' && (
          <div className="mt-6 space-y-5">
            <label className="block text-base sm:text-lg">
              When did you move to family pension?
              <input
                className="mt-3 block w-full border-0 border-b-2 border-green-500 bg-transparent text-base focus:border-green-600 focus:ring-0 sm:text-lg"
                type="month"
                min="2019-04"
                max="2026-12"
                value={transitionDate.value}
                onChange={(event) =>
                  dispatch(createFamilyPensionDateChangedAction(event.target.value))
                }
              />
            </label>
            <Hint>Select the month your family pension commenced.</Hint>
            {transitionDate.isValid === false && showError && (
              <ErrorField>
                {transitionDate.error || 'Select a month between April 2019 and December 2026'}
              </ErrorField>
            )}
            <div className="text-base font-medium sm:text-lg">
              Present family pension (without DR and ex-gratia)
            </div>
            <RupeeField
              label="Present family pension without DR and ex-gratia (rupees)"
              value={familyPension.value}
              onChange={(value) => dispatch(createFamilyPensionChangedAction(value))}
            />
            <NumberInWords className="text-lg font-extralight mt-5" value={familyPension.value} />
            {familyPension.isValid === false && showError && (
              <ErrorField>
                {familyPension.error || 'Enter a valid family pension amount'}
              </ErrorField>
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
