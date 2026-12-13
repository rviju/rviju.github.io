import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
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
        <div className="mt-5 flex gap-6 text-xl">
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
        </div>
        {value.isValid === false && showError && (
          <ErrorField>Please select a pension type</ErrorField>
        )}
      </>
    </Frame>
  );
}

export { PensionTypeFrame };
