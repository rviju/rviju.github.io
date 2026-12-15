import { ErrorField } from '@/components/ErrorField';
import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import NumberInWords from '@/components/NumberInWords';
import { RupeeField } from '@/components/RupeeField';
import { Dispatch, useCallback, useState } from 'react';
import { createBasicPensionChangedAction } from '../reducer';
import { BasicPensionChangedAction, Field } from '../types';

type BasicPensionFrameProps = {
  label: string;
  value: Field<string>;
  dispatch: Dispatch<BasicPensionChangedAction>;
};

function BasicPensionFrame({ label, value, dispatch }: BasicPensionFrameProps) {
  const [showError, setShowError] = useState(false);
  const canMoveForward = useCallback(() => {
    dispatch(createBasicPensionChangedAction(value.value));
    setShowError(true);
    return value.isValid;
  }, [value.isValid, value.value, dispatch]);
  return (
    <Frame canMoveForward={canMoveForward}>
      <>
        <div className="text-3xl font-extrabold leading-9 tracking-tight">{label}</div>
        <Hint>
          {label === 'Family pension as on Mar 2019'
            ? 'Enter the monthly family pension amount as it stood in March 2019, excluding dearness relief (DR) and ex-gratia.'
            : 'Enter your monthly basic pension at retirement, excluding dearness relief (DR) and ex-gratia.'}
        </Hint>
        <RupeeField
          label={`${label} (rupees)`}
          value={value.value}
          onChange={(value) => dispatch(createBasicPensionChangedAction(value))}
        />
        <NumberInWords className="text-lg font-extralight mt-5" value={value.value}></NumberInWords>
        {value.isValid === false && showError && <ErrorField>{value.error}</ErrorField>}
      </>
    </Frame>
  );
}

export { BasicPensionFrame };
