import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import css from './FullPageForm.module.css';

type Position = 'active' | 'prev' | 'next';

type FrameInternalProps = {
  state: Position;
  onPrevClicked?: () => void;
  onNextClicked?: () => void;
};

type FrameContextValue = FrameInternalProps;

const FrameInternal: React.FC<FrameInternalProps> = ({
  state,
  onPrevClicked,
  onNextClicked,
  children,
}) => {
  const frameRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (state === 'active' && frame) {
      frame.scrollTop = 0;
      if (frame.parentElement) {
        frame.parentElement.scrollTop = 0;
      }
      const selectedRadio = frame.querySelector<HTMLElement>('input[type="radio"]:checked');
      const firstFocusable = frame.querySelector<HTMLElement>(
        'input:not([type="hidden"]):not([type="radio"]), select, textarea, input[type="radio"]'
      );
      (selectedRadio ?? firstFocusable)?.focus({ preventScroll: true });
    }
  }, [state]);

  return (
    <li
      ref={frameRef}
      data-state={state}
      aria-hidden={state !== 'active'}
      className={`${css['frame']}`}
    >
      {children}
      <div className={`${css['action-bar']}`}>
        {onPrevClicked ? (
          <button
            type="button"
            className={`${css['action-button']} primary-button`}
            onClick={onPrevClicked}
          >
            Back
          </button>
        ) : (
          <span></span>
        )}
        {onNextClicked && (
          <button
            type="button"
            className={`${css['action-button']} primary-button`}
            data-next="true"
            onClick={onNextClicked}
          >
            Next
          </button>
        )}
      </div>
    </li>
  );
};

const FullPageFormContext = React.createContext<FrameContextValue>({
  state: 'active',
});

const useFullPageForm = () => useContext(FullPageFormContext);

export const Frame: React.FC<{ canMoveForward?: () => boolean }> = ({
  canMoveForward: canMoveNext = () => true,
  children,
}) => {
  const { state, onNextClicked: moveNext, onPrevClicked: movePrevious } = useFullPageForm();
  return (
    <FrameInternal
      onNextClicked={() => canMoveNext() && moveNext()}
      onPrevClicked={movePrevious}
      state={state}
    >
      {children}
    </FrameInternal>
  );
};

Frame.displayName = 'Frame';

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      className={`${css['close-button']}`}
      aria-label="Close calculator"
      onClick={() => onClose()}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className={`${css['fill-current-color']}`}
      >
        <path
          fillRule="evenodd"
          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
}

const FullPageForm: React.FC<{
  onClose: () => void;
  onSubmit: () => void;
  children: React.ReactNode;
  stepCount?: number;
  className?: string;
}> = ({ onClose, onSubmit, children, stepCount, className }) => {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const frames = React.Children.toArray(children).filter(React.isValidElement);
  const childrenCount = frames.length;
  const progressStepCount = Math.max(stepCount ?? childrenCount, childrenCount);
  const moveNext = useCallback(() => {
    if (index + 1 === childrenCount) {
      onSubmit();
    }
    setIndex((index) => {
      if (index + 1 < childrenCount) {
        return index + 1;
      } else {
        return index;
      }
    });
  }, [childrenCount, index, onSubmit]);
  const movePrevious = useCallback(() => setIndex((index) => (index > 0 ? index - 1 : 0)), []);
  const progress = progressStepCount > 0 ? ((index + 1) / progressStepCount) * 100 : 0;

  return (
    <div ref={containerRef} className={`${css['full-page-form-container']} ${className}`}>
      <div className={`${css['full-page-form']}`}>
        <div className={`${css['close-button-container']}`}>
          <CloseButton onClose={onClose} />
        </div>
        <div className="px-5 pb-4 sm:px-8" role="group" aria-label="Calculator progress">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-gray-700">
            <span>Progress</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-gray-200"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-valuetext={`Step ${Math.min(
              index + 1,
              progressStepCount
            )} of ${progressStepCount}`}
            aria-label="Calculator progress"
          >
            <div
              className="h-full rounded-full bg-green-700 transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className={`${css['form-shell']}`}>
          {/* This form advances the active frame on Enter, so its key listener is intentional. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <form
            className={`${css['form-content']}`}
            autoComplete="off"
            autoCorrect="off"
            onKeyDown={(ev) => {
              if (ev.key === 'Enter') {
                ev.preventDefault();
                ev.currentTarget
                  .querySelector<HTMLButtonElement>(
                    'li[data-state="active"] button[data-next="true"]'
                  )
                  ?.click();
              }
            }}
          >
            <ol className={`${css['list-style']}`}>
              {frames.map((child, cIndex) => {
                if (cIndex < index - 1 || cIndex > index + 1) {
                  return null;
                }

                return (
                  <FullPageFormContext.Provider
                    key={cIndex}
                    value={{
                      onPrevClicked: cIndex !== 0 ? movePrevious : null,
                      onNextClicked: moveNext,
                      state: cIndex === index ? 'active' : cIndex === index - 1 ? 'prev' : 'next',
                    }}
                  >
                    {child}
                  </FullPageFormContext.Provider>
                );
              })}
            </ol>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FullPageForm;
