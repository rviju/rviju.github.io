import { useReducer } from 'react';
import {
  calculateArrears,
  calculateArrearsWithFamilyPension,
  calculateDrDec2026,
  calculateJan2027Pension,
} from './dr-calculator';
import {
  BasicPensionChangedAction,
  CommutationChangedAction,
  DrActionPayLoad,
  DrCalculatorFormState,
  FamilyPensionChangedAction,
  FamilyPensionDateChangedAction,
  FamilyPensionTransitionChangedAction,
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

export function createFamilyPensionTransitionChangedAction(
  value: 'yes' | 'no' | ''
): FamilyPensionTransitionChangedAction {
  return { type: 'family_pension_transition_changed', payload: value };
}

export function createFamilyPensionDateChangedAction(
  value: string
): FamilyPensionDateChangedAction {
  return { type: 'family_pension_date_changed', payload: value };
}

export function createFamilyPensionChangedAction(value: string): FamilyPensionChangedAction {
  return { type: 'family_pension_changed', payload: value };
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

function familyPensionChanged(action: FamilyPensionChangedAction): Partial<DrCalculatorFormState> {
  return { familyPension: numberChanged(action.payload, 'Family Pension') };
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
  familyPensionTransition: { value: '', isValid: false, error: '' },
  familyPensionDate: { value: '', isValid: false, error: '' },
  familyPension: { value: '', isValid: false, error: '' },
  dec2026: null,
  jan2027: null,
  arrearsBreakdown: null,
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
    case 'family_pension_transition_changed':
      returnState = {
        ...state,
        familyPensionTransition: {
          value: action.payload,
          ...(action.payload ? ValidationSuccess : { isValid: false, error: '' }),
        },
        ...(action.payload === 'no'
          ? {
              familyPensionDate: { value: '', isValid: false, error: '' },
              familyPension: { value: '', isValid: false, error: '' },
            }
          : {}),
      };
      break;
    case 'family_pension_date_changed':
      returnState = {
        ...state,
        familyPensionDate: {
          value: action.payload,
          ...(action.payload >= '2019-04' && action.payload <= '2026-12'
            ? ValidationSuccess
            : { isValid: false, error: 'Select a month between April 2019 and December 2026' }),
        },
      };
      break;
    case 'family_pension_changed':
      returnState = { ...state, ...familyPensionChanged(action) };
      break;
    case 'reset':
      returnState = { ...initial_state };
      break;
  }

  return computeDr(returnState);
}

export const useDrReducer = () => useReducer(DrCalculatorFormReducer, initial_state);

function computeDr(state: DrCalculatorFormState): DrCalculatorFormState {
  const hasFamilyPension = state.familyPensionTransition.value === 'yes';
  const familyPensionInputsValid =
    state.familyPensionTransition.isValid &&
    (!hasFamilyPension || (state.familyPensionDate.isValid && state.familyPension.isValid));
  if (
    state.basicPension.isValid &&
    (hasFamilyPension || state.commutation.isValid) &&
    familyPensionInputsValid
  ) {
    const calculationPension = parseInt(
      hasFamilyPension ? state.familyPension.value : state.basicPension.value,
      10
    );
    const commutation = hasFamilyPension ? 0 : parseInt(state.commutation.value, 10);
    const dec2026Dr = calculateDrDec2026(state.retirementYearIndex, calculationPension);

    const grossPension =
      parseFloat(dec2026Dr.dr) +
      calculationPension +
      dec2026Dr.exGratia +
      dec2026Dr.additionalExgratia;
    const netPension = grossPension - commutation;
    const additionalExgratia = dec2026Dr.additionalExgratia;
    const jan2027Pension = calculateJan2027Pension(
      state.retirementYearIndex,
      calculationPension,
      commutation
    );
    const arrearsBreakdown = hasFamilyPension
      ? calculateArrearsWithFamilyPension(
          state.retirementYearIndex,
          parseInt(state.basicPension.value, 10),
          calculationPension,
          state.familyPensionDate.value
        )
      : null;
    const arrears = hasFamilyPension
      ? arrearsBreakdown.beforeFamilyPension + arrearsBreakdown.afterFamilyPension
      : calculateArrears(state.retirementYearIndex, calculationPension);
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
      arrearsBreakdown,
    };
  }
  return {
    ...state,
    drCalculated: false,
    dec2026: null,
    jan2027: null,
    arrearsBreakdown: null,
  };
}
