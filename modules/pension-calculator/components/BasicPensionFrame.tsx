import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import NumberInWords from '@/components/NumberInWords';
import { RupeeField } from '@/components/RupeeField';
import { Dispatch, useCallback, useState } from 'react';
import {
  createAdditionalPensionChangedAction,
  createAdditionalPensionChoiceChangedAction,
  createBasicPensionChangedAction,
} from '../reducer';
import { DrActionPayLoad, Field } from '../types';

type BasicPensionFrameProps = {
  label: string;
  value: Field<string>;
  additionalPensionChoice?: Field<'yes' | 'no' | ''>;
  additionalPension?: Field<string>;
  dispatch: Dispatch<DrActionPayLoad>;
  pensionType?: 'service' | 'family';
};

function BasicPensionFrame({
  label,
  value,
  additionalPensionChoice,
  additionalPension,
  dispatch,
  pensionType = 'service',
}: BasicPensionFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    dispatch(createBasicPensionChangedAction(value.value));
    setShowError(true);
    return (
      value.isValid &&
      (!additionalPensionChoice ||
        (additionalPensionChoice.isValid &&
          (additionalPensionChoice.value !== 'yes' || additionalPension?.isValid === true)))
    );
  }, [additionalPension?.isValid, additionalPensionChoice, value.isValid, value.value, dispatch]);
  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">{label}</div>
        <Hint>
          {pensionType === 'family'
            ? 'Enter the staff member’s monthly pension at retirement, excluding dearness relief (DR) and ex-gratia.'
            : 'Enter your monthly staff pension at retirement, excluding dearness relief (DR) and ex-gratia.'}
        </Hint>
        <RupeeField
          label={`${label} (rupees)`}
          value={value.value}
          onChange={(value) => dispatch(createBasicPensionChangedAction(value))}
        />
        <NumberInWords className="text-lg font-extralight mt-5" value={value.value}></NumberInWords>
        {value.isValid === false && showError && <ErrorField>{value.error}</ErrorField>}
        {additionalPensionChoice && additionalPension && (
          <div className="mt-6">
            <div className="text-xl font-bold">
              {pensionType === 'family'
                ? 'Was additional pension earned by the staff member?'
                : 'Are you earning additional pension?'}
            </div>
            <Hint>
              {pensionType === 'family'
                ? 'Select yes to enter the staff member’s monthly additional pension. This amount does not include dearness relief.'
                : 'Select yes to enter your monthly additional pension. This amount does not include dearness relief.'}
            </Hint>
            <fieldset className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-base sm:text-lg">
              <legend className="sr-only">Earning additional pension</legend>
              {(['yes', 'no'] as const).map((answer) => (
                <label key={answer} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="additional-pension-choice"
                    value={answer}
                    checked={additionalPensionChoice.value === answer}
                    onChange={() => dispatch(createAdditionalPensionChoiceChangedAction(answer))}
                  />
                  {answer === 'yes' ? 'Yes' : 'No'}
                </label>
              ))}
            </fieldset>
            {additionalPensionChoice.value === 'yes' && (
              <div className="mt-4">
                <RupeeField
                  label="Additional pension (rupees)"
                  value={additionalPension.value}
                  onChange={(amount) => dispatch(createAdditionalPensionChangedAction(amount))}
                />
                <NumberInWords
                  className="mt-5 text-lg font-extralight"
                  value={additionalPension.value}
                />
                {additionalPension.isValid === false && showError && (
                  <ErrorField>{additionalPension.error}</ErrorField>
                )}
              </div>
            )}
          </div>
        )}
      </>
    </Frame>
  );
}

export { BasicPensionFrame };
