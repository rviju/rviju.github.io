import { Frame } from '@/components/full-page-forms/FullPageForm';
import { Hint } from '@/components/Hint';
import { Dispatch } from 'react';
import { createRetirementYearChangedAction } from '../reducer';
import { RetirementYearChangedAction } from '../types';

type RetirementYearFrameProps = {
  value: number;
  dispatch: Dispatch<RetirementYearChangedAction>;
  options: string[];
};

function RetirementYearFrame({ value, dispatch, options }: RetirementYearFrameProps) {
  return (
    <Frame>
      <>
        <label className="text-3xl font-extrabold leading-9 tracking-tight">
          Retirement period
          <select
            className="mt-5 w-full text-base font-normal text-black sm:text-lg"
            value={value}
            onChange={(ev) =>
              dispatch(createRetirementYearChangedAction(parseInt(ev.target.value, 10)))
            }
          >
            {options.map((option, index) => (
              <option key={option} value={index + 1}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <Hint>
          Select the period that includes your retirement date. The calculator uses this to apply
          the relevant pension revision.
        </Hint>
      </>
    </Frame>
  );
}

export { RetirementYearFrame };
