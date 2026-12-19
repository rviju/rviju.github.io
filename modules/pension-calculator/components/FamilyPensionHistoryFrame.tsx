import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import NumberInWords from '@/components/NumberInWords';
import { RupeeField } from '@/components/RupeeField';
import { Dispatch, useCallback, useState } from 'react';
import {
  createFamilyPensionChangeAddedAction,
  createFamilyPensionChangeAmountChangedAction,
  createFamilyPensionChangeDateChangedAction,
  createFamilyPensionChangeRemovedAction,
  createFamilyPensionStartingAmountChangedAction,
} from '../reducer';
import { DrActionPayLoad, FamilyPensionChange, Field } from '../types';

type FamilyPensionHistoryFrameProps = {
  period: Field<'before' | 'after' | ''>;
  transitionDate: Field<string>;
  startingAmount: Field<string>;
  changes: FamilyPensionChange[];
  dispatch: Dispatch<DrActionPayLoad>;
};

function FamilyPensionHistoryFrame({
  period,
  transitionDate,
  startingAmount,
  changes,
  dispatch,
}: FamilyPensionHistoryFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return (
      startingAmount.isValid &&
      changes.every((change) => change.effectiveDate.isValid && change.amount.isValid)
    );
  }, [startingAmount.isValid, changes]);

  const startingAmountLabel =
    period.value === 'before'
      ? 'Family pension as on Mar 2019'
      : `Starting family pension (${transitionDate.value || 'on the move date'})`;

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          Family pension amounts and changes
        </div>
        <Hint>
          Enter each monthly family pension amount without DR and ex-gratia. The amount on the last
          dated change—or the starting amount if there are no changes—is used as your present family
          pension for the results.
        </Hint>
        <div className="mt-6">
          <div className="text-base font-medium sm:text-lg">
            {startingAmountLabel} (without DR and ex-gratia)
          </div>
          <RupeeField
            label={`${startingAmountLabel} without DR and ex-gratia (rupees)`}
            value={startingAmount.value}
            onChange={(value) => dispatch(createFamilyPensionStartingAmountChangedAction(value))}
          />
          <NumberInWords className="mt-5 text-lg font-extralight" value={startingAmount.value} />
          {startingAmount.isValid === false && showError && (
            <ErrorField>{startingAmount.error || 'Enter a valid family pension amount'}</ErrorField>
          )}
        </div>
        <div className="mt-8 space-y-5">
          <div className="text-base font-medium sm:text-lg">Later changes (optional)</div>
          <Hint>
            Add each change after the starting month. Enter the new monthly amount without DR and
            ex-gratia, and the month it took effect. Leave this list empty if the amount did not
            change.
          </Hint>
          {changes.map((change, index) => (
            <fieldset key={index} className="space-y-3 rounded border border-gray-300 p-4">
              <legend className="px-2 text-base font-semibold">Change {index + 1}</legend>
              <label className="block text-base sm:text-lg">
                Effective from
                <input
                  className="mt-3 block w-full border-0 border-b-2 border-green-500 bg-transparent text-base focus:border-green-600 focus:ring-0 sm:text-lg"
                  type="month"
                  min="2019-04"
                  max="2026-12"
                  value={change.effectiveDate.value}
                  onChange={(event) =>
                    dispatch(createFamilyPensionChangeDateChangedAction(index, event.target.value))
                  }
                />
              </label>
              {change.effectiveDate.isValid === false && showError && (
                <ErrorField>
                  {change.effectiveDate.error || 'Select a valid effective month'}
                </ErrorField>
              )}
              <div className="text-base font-medium sm:text-lg">
                New monthly family pension (without DR and ex-gratia)
              </div>
              <RupeeField
                label={`Change ${index + 1} family pension without DR and ex-gratia (rupees)`}
                value={change.amount.value}
                onChange={(value) =>
                  dispatch(createFamilyPensionChangeAmountChangedAction(index, value))
                }
              />
              <NumberInWords className="mt-5 text-lg font-extralight" value={change.amount.value} />
              {change.amount.isValid === false && showError && (
                <ErrorField>
                  {change.amount.error || 'Enter a valid family pension amount'}
                </ErrorField>
              )}
              <button
                type="button"
                className="text-sm font-semibold text-red-700 underline"
                onClick={() => dispatch(createFamilyPensionChangeRemovedAction(index))}
              >
                Remove change {index + 1}
              </button>
            </fieldset>
          ))}
          <button
            type="button"
            className="primary-button"
            onClick={() => dispatch(createFamilyPensionChangeAddedAction())}
          >
            Add a change
          </button>
        </div>
      </>
    </Frame>
  );
}

export { FamilyPensionHistoryFrame };
