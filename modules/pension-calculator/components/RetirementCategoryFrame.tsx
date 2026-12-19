import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import { Dispatch, useCallback, useState } from 'react';
import {
  createRetirementCategoryChangedAction,
  createRetirementYearChangedAction,
} from '../reducer';
import { DrActionPayLoad, Field, RetirementCategory } from '../types';

type RetirementCategoryFrameProps = {
  value: Field<RetirementCategory>;
  retirementYearIndex: number;
  yearOptions: string[];
  dispatch: Dispatch<DrActionPayLoad>;
  pensionType: 'service' | 'family';
};

function RetirementCategoryFrame({
  value,
  retirementYearIndex,
  yearOptions,
  dispatch,
  pensionType,
}: RetirementCategoryFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return value.isValid;
  }, [value.isValid]);

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          {pensionType === 'family'
            ? 'Choose the staff member’s retirement category'
            : 'Choose your retirement category'}
        </div>
        <Hint>
          {pensionType === 'family'
            ? 'Select the category that applied to the staff member.'
            : 'Select the category that applies to you.'}
        </Hint>
        <fieldset className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base sm:text-lg">
          <legend className="sr-only">Retirement category</legend>
          {(['officer', 'awardStaff'] as const).map((category) => (
            <label key={category} className="flex items-center gap-2">
              <input
                type="radio"
                name="retirement-category"
                value={category}
                checked={value.value === category}
                onChange={() => dispatch(createRetirementCategoryChangedAction(category))}
              />
              {category === 'officer' ? 'Retired Officer' : 'Retired Award Staff'}
            </label>
          ))}
        </fieldset>
        {value.value && (
          <>
            <label className="mt-6 block text-xl font-bold">
              Retirement period
              <select
                className="mt-3 w-full text-base font-normal text-black sm:text-lg"
                value={retirementYearIndex}
                onChange={(event) =>
                  dispatch(createRetirementYearChangedAction(parseInt(event.target.value, 10)))
                }
              >
                {yearOptions.map((option, index) => (
                  <option key={option} value={index + 1}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <Hint>
              {pensionType === 'family'
                ? 'Select the period that includes the staff member’s retirement date. The calculator uses this to apply the relevant pension revision.'
                : 'Select the period that includes your retirement date. The calculator uses this to apply the relevant pension revision.'}
            </Hint>
          </>
        )}
        {value.isValid === false && showError && (
          <ErrorField>Please select a retirement category</ErrorField>
        )}
      </>
    </Frame>
  );
}

export { RetirementCategoryFrame };
