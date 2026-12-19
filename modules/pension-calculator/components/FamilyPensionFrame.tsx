import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import { Dispatch, useCallback, useState } from 'react';
import {
  createFamilyPensionDateChangedAction,
  createFamilyPensionPeriodChangedAction,
} from '../reducer';
import { DrActionPayLoad, Field } from '../types';

type FamilyPensionFrameProps = {
  period: Field<'before' | 'after' | ''>;
  transitionDate: Field<string>;
  dispatch: Dispatch<DrActionPayLoad>;
};

function FamilyPensionFrame({ period, transitionDate, dispatch }: FamilyPensionFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return period.isValid && (period.value === 'before' || transitionDate.isValid);
  }, [period, transitionDate.isValid]);

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          Did the staff member’s pension move to family pension before or after Mar 2019?
        </div>
        <Hint>
          Choose when the family pension began. On the next screen, enter the family pension amount
          for March 2019 or the month it started, followed by any later changes.
        </Hint>
        <fieldset className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base sm:text-lg">
          <legend className="sr-only">When did the pension move to family pension?</legend>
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
              When did the pension move to family pension?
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
            <Hint>Select the month the family pension commenced.</Hint>
            {transitionDate.isValid === false && showError && (
              <ErrorField>
                {transitionDate.error || 'Select a month between April 2019 and December 2026'}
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
