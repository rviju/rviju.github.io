import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import { Dispatch, useCallback, useState } from 'react';
import { createRetirementCategoryChangedAction } from '../reducer';
import { DrActionPayLoad, Field, RetirementCategory } from '../types';

type RetirementCategoryFrameProps = {
  value: Field<RetirementCategory>;
  dispatch: Dispatch<DrActionPayLoad>;
};

function RetirementCategoryFrame({ value, dispatch }: RetirementCategoryFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return value.isValid;
  }, [value.isValid]);

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          Choose your retirement category
        </div>
        <Hint>Select the category that applies to you.</Hint>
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
        {value.isValid === false && showError && (
          <ErrorField>Please select a retirement category</ErrorField>
        )}
      </>
    </Frame>
  );
}

export { RetirementCategoryFrame };
