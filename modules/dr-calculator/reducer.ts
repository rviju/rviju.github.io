import { useReducer } from 'react';
import {
  calculateArrears,
  calculateArrearsWithFamilyPension,
  calculateDec2026Pension,
  calculateJan2027Pension,
} from './dr-calculator';
import {
  BasicPensionChangedAction,
  CommutationChangedAction,
  DrActionPayLoad,
  DrCalculatorFormState,
  FamilyPensionChangedAction,
  FamilyPensionDateChangedAction,
  FamilyPensionPeriodChangedAction,
  FieldValidation,
  PensionTypeChangedAction,
  ResetAction,
  RetirementYearChangedAction,
} from './types';

export function createBasicPensionChangedAction(value: string): BasicPensionChangedAction {
  return { type: 'basic_pension_changed', payload: value };
}

export function createPensionTypeChangedAction(
  value: 'service' | 'family' | ''
): PensionTypeChangedAction {
  return { type: 'pension_type_changed', payload: value };
}

export function createCommutationChangedAction(value: string): CommutationChangedAction {
  return { type: 'commutation_changed', payload: value };
}

export function createRetirementYearChangedAction(value: number): RetirementYearChangedAction {
  return { type: 'retirement_year_changed', payload: { retirementYearIndex: value } };
}

export function createFamilyPensionPeriodChangedAction(
  value: 'before' | 'after' | ''
): FamilyPensionPeriodChangedAction {
  return { type: 'family_pension_period_changed', payload: value };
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

export const initialDrCalculatorFormState: DrCalculatorFormState = {
  pensionType: { value: '', isValid: false, error: '' },
  basicPension: { value: '', isValid: false, error: '' },
  retirementYearIndex: 1,
  commutation: { value: '0', isValid: false, error: '' },
  familyPensionPeriod: { value: '', isValid: false, error: '' },
  familyPensionDate: { value: '', isValid: false, error: '' },
  familyPension: { value: '', isValid: false, error: '' },
  dec2026: null,
  jan2027: null,
  arrearsBreakdown: null,
  yearOptions: clericalYearOption,
  drCalculated: false,
};

export function DrCalculatorFormReducer(
  state: DrCalculatorFormState,
  action: DrActionPayLoad
): DrCalculatorFormState {
  let returnState: DrCalculatorFormState;
  switch (action.type) {
    case 'pension_type_changed':
      returnState =
        action.payload === state.pensionType.value
          ? state
          : {
              ...state,
              pensionType: {
                value: action.payload,
                ...(action.payload ? ValidationSuccess : { isValid: false, error: '' }),
              },
              basicPension: { value: '', isValid: false, error: '' },
              commutation: { value: '0', isValid: false, error: '' },
              familyPensionPeriod: { value: '', isValid: false, error: '' },
              familyPensionDate: { value: '', isValid: false, error: '' },
              familyPension: { value: '', isValid: false, error: '' },
            };
      break;
    case 'basic_pension_changed':
      returnState = { ...state, ...basicPensionChanged(action) };
      break;
    case 'retirement_year_changed':
      returnState = { ...state, retirementYearIndex: action.payload.retirementYearIndex };
      break;
    case 'commutation_changed':
      returnState = { ...state, ...deductionsChanged(action) };
      break;
    case 'family_pension_period_changed':
      returnState = {
        ...state,
        familyPensionPeriod: {
          value: action.payload,
          ...(action.payload ? ValidationSuccess : { isValid: false, error: '' }),
        },
        basicPension: { value: '', isValid: false, error: '' },
        familyPensionDate: { value: '', isValid: false, error: '' },
        familyPension: { value: '', isValid: false, error: '' },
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
      returnState = { ...initialDrCalculatorFormState };
      break;
  }

  return computeDr(returnState);
}

export const useDrReducer = () => useReducer(DrCalculatorFormReducer, initialDrCalculatorFormState);

function computeDr(state: DrCalculatorFormState): DrCalculatorFormState {
  const isFamilyPension = state.pensionType.value === 'family';
  const hasPost2019FamilyPension = isFamilyPension && state.familyPensionPeriod.value === 'after';
  const familyPensionInputsValid =
    state.pensionType.isValid &&
    (!isFamilyPension ||
      (state.familyPensionPeriod.isValid &&
        (!hasPost2019FamilyPension ||
          (state.familyPensionDate.isValid && state.familyPension.isValid))));
  if (
    state.basicPension.isValid &&
    (isFamilyPension || state.commutation.isValid) &&
    familyPensionInputsValid
  ) {
    const calculationPension = parseInt(
      hasPost2019FamilyPension ? state.familyPension.value : state.basicPension.value,
      10
    );
    const commutation = isFamilyPension ? 0 : parseInt(state.commutation.value, 10);
    const dec2026Pension = calculateDec2026Pension(
      state.retirementYearIndex,
      calculationPension,
      commutation
    );
    const jan2027Pension = calculateJan2027Pension(
      state.retirementYearIndex,
      calculationPension,
      commutation
    );
    const arrearsBreakdown = hasPost2019FamilyPension
      ? calculateArrearsWithFamilyPension(
          state.retirementYearIndex,
          parseInt(state.basicPension.value, 10),
          calculationPension,
          state.familyPensionDate.value
        )
      : null;
    const arrears = hasPost2019FamilyPension
      ? arrearsBreakdown.beforeFamilyPension + arrearsBreakdown.afterFamilyPension
      : calculateArrears(state.retirementYearIndex, calculationPension);
    return {
      ...state,
      drCalculated: true,
      dec2026: dec2026Pension,
      jan2027: {
        ...jan2027Pension,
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
