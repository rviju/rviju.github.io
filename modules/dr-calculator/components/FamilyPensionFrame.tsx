import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import NumberInWords from '@/components/NumberInWords';
import { RupeeField } from '@/components/RupeeField';
import { Dispatch, useCallback, useState } from 'react';
import {
  createFamilyPensionChangedAction,
  createFamilyPensionDateChangedAction,
  createFamilyPensionTransitionChangedAction,
} from '../reducer';
import { DrActionPayLoad, Field } from '../types';

type FamilyPensionFrameProps = {
  transition: Field<'yes' | 'no' | ''>;
  transitionDate: Field<string>;
  familyPension: Field<string>;
  dispatch: Dispatch<DrActionPayLoad>;
};

function FamilyPensionFrame({
  transition,
  transitionDate,
  familyPension,
  dispatch,
}: FamilyPensionFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return (
      transition.isValid &&
      (transition.value === 'no' || (transitionDate.isValid && familyPension.isValid))
    );
  }, [transition, transitionDate.isValid, familyPension.isValid]);

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          Did you move to family pension after March 2019?
        </div>
        <div className="mt-5 flex gap-6 text-xl">
          {(['yes', 'no'] as const).map((answer) => (
            <label key={answer} className="flex items-center gap-2">
              <input
                type="radio"
                name="family-pension-transition"
                value={answer}
                checked={transition.value === answer}
                onChange={() => dispatch(createFamilyPensionTransitionChangedAction(answer))}
              />
              {answer === 'yes' ? 'Yes' : 'No'}
            </label>
          ))}
        </div>
        {transition.value === 'yes' && (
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
            <div className="text-xl">Family pension at that date</div>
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
        {transition.isValid === false && showError && (
          <ErrorField>Please select Yes or No</ErrorField>
        )}
      </>
    </Frame>
  );
}

export { FamilyPensionFrame };
