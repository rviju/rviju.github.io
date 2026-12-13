import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import { Dispatch, useCallback, useState } from 'react';
import { createPensionTypeChangedAction } from '../reducer';
import { DrActionPayLoad, Field } from '../types';

type PensionTypeFrameProps = {
  value: Field<'service' | 'family' | ''>;
  dispatch: Dispatch<DrActionPayLoad>;
};

function PensionTypeFrame({ value, dispatch }: PensionTypeFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    setShowError(true);
    return value.isValid;
  }, [value.isValid]);

  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">
          What pension are you getting?
        </div>
        <Hint>
          Choose service pension if you receive a pension from your own service, or family pension
          if you receive it as an eligible family member.
        </Hint>
        <fieldset className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base sm:text-lg">
          <legend className="sr-only">Pension type</legend>
          {(['service', 'family'] as const).map((type) => (
            <label key={type} className="flex items-center gap-2">
              <input
                type="radio"
                name="pension-type"
                value={type}
                checked={value.value === type}
                onChange={() => dispatch(createPensionTypeChangedAction(type))}
              />
              {type === 'service' ? 'Service pension' : 'Family pension'}
            </label>
          ))}
        </fieldset>
        {value.isValid === false && showError && (
          <ErrorField>Please select a pension type</ErrorField>
        )}
      </>
    </Frame>
  );
}

export { PensionTypeFrame };
