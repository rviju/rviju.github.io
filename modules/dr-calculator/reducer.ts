import { useReducer } from 'react';
import { calculateArrears, calculateDrDec2026, calculateJan2027Pension } from './dr-calculator';
import {
  BasicPensionChangedAction,
  CommutationChangedAction,
  DrActionPayLoad,
  DrCalculatorFormState,
  FieldValidation,
  ResetAction,
  RetirementYearChangedAction,
} from './types';

export function createBasicPensionChangedAction(value: string): BasicPensionChangedAction {
  return { type: 'basic_pension_changed', payload: value };
}

export function createCommutationChangedAction(value: string): CommutationChangedAction {
  return { type: 'commutation_changed', payload: value };
}

export function createRetirementYearChangedAction(value: number): RetirementYearChangedAction {
  return { type: 'retirement_year_changed', payload: { retirementYearIndex: value } };
}

export function createResetAction(): ResetAction {
  return { type: 'reset' };
}

const ValidationSuccess: FieldValidation = {
  isValid: true,
};

function numberChanged(payload: string, fieldName: string) {
  let isInValid: FieldValidation = null;
  const value = parseInt(payload, 10);
  isInValid =
    !isInValid && isNaN(value)
      ? { isValid: false, error: `${fieldName} should be a valid number` }
      : isInValid;

  isInValid =
    !isInValid && payload.length > 7
      ? { isValid: false, error: `We support ${fieldName} less than 99 Lakhs only` }
      : isInValid;
  return { value: payload, ...(isInValid ?? ValidationSuccess) };
}

function basicPensionChanged(action: BasicPensionChangedAction): Partial<DrCalculatorFormState> {
  return { basicPension: numberChanged(action.payload, 'Basic Pension') };
}

function deductionsChanged(action: CommutationChangedAction): Partial<DrCalculatorFormState> {
  return { commutation: numberChanged(action.payload, 'Commuted Portion') };
}

const clericalYearOption = [
  'Before 01-Nov-1992',
  'Between 01-Nov-1992 and 31-Oct-1997',
  'Between 01-Nov-1997 and 31-Oct-2002',
  'Between 01-Nov-2002 and 31-Oct-2007',
  'Between 01-Nov-2007 and 31-Oct-2012',
  'Between 01-Nov-2012 and 31-Oct-2017',
  'Between 01-Nov-2017 and 31-Oct-2022',
  'On or After 01-Nov-2022',
];

const initial_state: DrCalculatorFormState = {
  basicPension: { value: '', isValid: false, error: '' },
  retirementYearIndex: 1,
  commutation: { value: '0', isValid: false, error: '' },
  dec2026: null,
  jan2027: null,
  yearOptions: clericalYearOption,
  drCalculated: false,
};

function DrCalculatorFormReducer(
  state: DrCalculatorFormState,
  action: DrActionPayLoad
): DrCalculatorFormState {
  let returnState: DrCalculatorFormState;
  switch (action.type) {
    case 'basic_pension_changed':
      returnState = { ...state, ...basicPensionChanged(action) };
      break;
    case 'retirement_year_changed':
      returnState = { ...state, retirementYearIndex: action.payload.retirementYearIndex };
      break;
    case 'commutation_changed':
      returnState = { ...state, ...deductionsChanged(action) };
      break;
      break;
    case 'reset':
      returnState = { ...initial_state };
      break;
  }

  return computeDr(returnState);
}

export const useDrReducer = () => useReducer(DrCalculatorFormReducer, initial_state);

function computeDr(state: DrCalculatorFormState): DrCalculatorFormState {
  if (state.basicPension.isValid && state.commutation.isValid) {
    const basicPension = parseInt(state.basicPension.value, 10);
    const dec2026Dr = calculateDrDec2026(
      state.retirementYearIndex,
      parseInt(state.basicPension.value, 10)
    );

    const grossPension =
      parseFloat(dec2026Dr.dr) + basicPension + dec2026Dr.exGratia + dec2026Dr.additionalExgratia;
    const netPension = grossPension - parseFloat(state.commutation.value);
    const additionalExgratia = dec2026Dr.additionalExgratia;
    const jan2027Pension = calculateJan2027Pension(
      state.retirementYearIndex,
      basicPension,
      parseInt(state.commutation.value, 10)
    );
    const arrears = calculateArrears(state.retirementYearIndex, basicPension);
    return {
      ...state,
      drCalculated: true,
      dec2026: {
        dearnessRelief: parseFloat(dec2026Dr.dr),
        exGratia: dec2026Dr.exGratia,
        grossPension,
        netPension,
        additionalExgratia,
      },
      jan2027: {
        basicPension: jan2027Pension.basicPension,
        dearnessRelief: jan2027Pension.dr,
        exGratia: 0,
        grossPension: jan2027Pension.grossPension,
        netPension: jan2027Pension.netPension,
        additionalExgratia: 0,
        arrears,
      },
    };
  }
  return {
    ...state,
    drCalculated: false,
    dec2026: null,
    jan2027: null,
  };
}
