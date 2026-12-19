import { useReducer } from 'react';
import {
  calculateArrears,
  calculateArrearsByFinancialYear,
  calculateArrearsWithFamilyPension,
  calculateDec2026Pension,
  calculateJan2027Pension,
} from './dr-calculator';
import {
  BasicPensionChangedAction,
  CommutationChangedAction,
  DrActionPayLoad,
  DrCalculatorFormState,
  FamilyPensionChange,
  FamilyPensionChangeAddedAction,
  FamilyPensionChangeAmountChangedAction,
  FamilyPensionChangeDateChangedAction,
  FamilyPensionChangeRemovedAction,
  FamilyPensionDateChangedAction,
  FamilyPensionPeriodChangedAction,
  FamilyPensionStartingAmountChangedAction,
  Field,
  FieldValidation,
  PensionTypeChangedAction,
  ResetAction,
  RetirementCategory,
  RetirementCategoryChangedAction,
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

export function createRetirementCategoryChangedAction(
  value: RetirementCategory
): RetirementCategoryChangedAction {
  return { type: 'retirement_category_changed', payload: value };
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

export function createFamilyPensionStartingAmountChangedAction(
  value: string
): FamilyPensionStartingAmountChangedAction {
  return { type: 'family_pension_starting_amount_changed', payload: value };
}

export function createFamilyPensionChangeAddedAction(): FamilyPensionChangeAddedAction {
  return { type: 'family_pension_change_added' };
}

export function createFamilyPensionChangeRemovedAction(
  index: number
): FamilyPensionChangeRemovedAction {
  return { type: 'family_pension_change_removed', payload: index };
}

export function createFamilyPensionChangeDateChangedAction(
  index: number,
  value: string
): FamilyPensionChangeDateChangedAction {
  return { type: 'family_pension_change_date_changed', payload: { index, value } };
}

export function createFamilyPensionChangeAmountChangedAction(
  index: number,
  value: string
): FamilyPensionChangeAmountChangedAction {
  return { type: 'family_pension_change_amount_changed', payload: { index, value } };
}

export function createResetAction(): ResetAction {
  return { type: 'reset' };
}

const ValidationSuccess: FieldValidation = {
  isValid: true,
};

const YEAR_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

function numberChanged(payload: string, fieldName: string): Field<string> {
  const value = Number(payload);
  let validation: FieldValidation;

  if (payload.trim() === '' || !Number.isFinite(value)) {
    validation = { isValid: false, error: `${fieldName} should be a valid number` };
  } else if (value < 0) {
    validation = { isValid: false, error: `${fieldName} cannot be negative` };
  } else if (payload.length > 7) {
    validation = { isValid: false, error: `We support ${fieldName} less than 99 Lakhs only` };
  } else {
    validation = ValidationSuccess;
  }

  return { value: payload, ...validation };
}

function emptyFamilyPensionChange(): FamilyPensionChange {
  return {
    effectiveDate: { value: '', isValid: false, error: 'Select an effective month' },
    amount: { value: '', isValid: false, error: 'Family pension should be a valid number' },
  };
}

function dateChanged(value: string): Field<string> {
  return {
    value,
    ...(YEAR_MONTH_PATTERN.test(value) && value >= '2019-04' && value <= '2026-12'
      ? ValidationSuccess
      : { isValid: false, error: 'Select a month between April 2019 and December 2026' }),
  };
}

function validateFamilyPensionChanges(
  changes: FamilyPensionChange[],
  period: DrCalculatorFormState['familyPensionPeriod']['value'],
  transitionDate: string
): FamilyPensionChange[] {
  const startingDate = period === 'after' ? transitionDate : '2019-03';
  let previousDate = startingDate;

  return changes.map((change) => {
    const date = change.effectiveDate.value;
    let effectiveDate: Field<string>;

    if (!YEAR_MONTH_PATTERN.test(date) || date < '2019-04' || date > '2026-12') {
      effectiveDate = {
        value: date,
        isValid: false,
        error: 'Select a month between April 2019 and December 2026',
      };
    } else if (startingDate && date <= startingDate) {
      effectiveDate = {
        value: date,
        isValid: false,
        error: 'The change must be after the family pension starting month',
      };
    } else if (date <= previousDate) {
      effectiveDate = {
        value: date,
        isValid: false,
        error: 'Enter changes in chronological order',
      };
    } else {
      effectiveDate = { value: date, ...ValidationSuccess };
      previousDate = date;
    }

    return {
      effectiveDate,
      amount: numberChanged(change.amount.value, 'Family pension'),
    };
  });
}

const awardStaffYearOptions = [
  '5th BPS Period: 01.01.1986 - 31.10.1992',
  '6th BPS Period: 01.11.1992 - 31.03.1998',
  '7th BPS Period: 01.04.1998 - 31.10.2002',
];

const officerYearOptions = [
  '5th BPS Period: 01.01.1986 - 30.06.1993',
  '6th BPS Period: 01.07.1993 - 31.03.1998',
  '7th BPS Period: 01.04.1998 - 31.10.2002',
];

const laterBpsYearOptions = [
  'Between 01-Nov-2002 and 31-Oct-2007',
  'Between 01-Nov-2007 and 31-Oct-2012',
  'Between 01-Nov-2012 and 31-Oct-2017',
  'Between 01-Nov-2017 and 31-Oct-2022',
  'On or After 01-Nov-2022',
];

const clericalYearOption = [
  'Before 01-Nov-1992',
  'Between 01-Nov-1992 and 31-Oct-1997',
  'Between 01-Nov-1997 and 31-Oct-2002',
  ...laterBpsYearOptions,
];

function getRetirementYearOptions(category: RetirementCategory) {
  if (category === 'officer') return [...officerYearOptions, ...laterBpsYearOptions];
  if (category === 'awardStaff') return [...awardStaffYearOptions, ...laterBpsYearOptions];
  return clericalYearOption;
}

export const initialDrCalculatorFormState: DrCalculatorFormState = {
  pensionType: { value: '', isValid: false, error: '' },
  retirementCategory: { value: '', isValid: false, error: '' },
  basicPension: { value: '', isValid: false, error: '' },
  retirementYearIndex: 1,
  commutation: { value: '0', isValid: true },
  familyPensionPeriod: { value: '', isValid: false, error: '' },
  familyPensionDate: { value: '', isValid: false, error: '' },
  familyPensionStartingAmount: { value: '', isValid: false, error: '' },
  familyPensionChanges: [],
  dec2026: null,
  jan2027: null,
  arrearsBreakdown: null,
  arrearsByFinancialYear: null,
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
              retirementCategory: { value: '', isValid: false, error: '' },
              basicPension: { value: '', isValid: false, error: '' },
              commutation: { value: '0', isValid: true },
              familyPensionPeriod: { value: '', isValid: false, error: '' },
              familyPensionDate: { value: '', isValid: false, error: '' },
              familyPensionStartingAmount: { value: '', isValid: false, error: '' },
              familyPensionChanges: [],
              retirementYearIndex: 1,
              yearOptions: clericalYearOption,
            };
      break;
    case 'retirement_category_changed':
      returnState = {
        ...state,
        retirementCategory: {
          value: action.payload,
          ...(action.payload ? ValidationSuccess : { isValid: false, error: '' }),
        },
        yearOptions: getRetirementYearOptions(action.payload),
      };
      break;
    case 'basic_pension_changed':
      returnState = {
        ...state,
        basicPension: numberChanged(action.payload, 'Basic Pension'),
      };
      break;
    case 'retirement_year_changed':
      returnState = { ...state, retirementYearIndex: action.payload.retirementYearIndex };
      break;
    case 'commutation_changed':
      returnState = {
        ...state,
        commutation: numberChanged(action.payload, 'Commuted Portion'),
      };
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
        familyPensionStartingAmount: { value: '', isValid: false, error: '' },
        familyPensionChanges: [],
      };
      break;
    case 'family_pension_date_changed':
      returnState = { ...state, familyPensionDate: dateChanged(action.payload) };
      break;
    case 'family_pension_starting_amount_changed':
      returnState = {
        ...state,
        familyPensionStartingAmount: numberChanged(action.payload, 'Family pension'),
      };
      break;
    case 'family_pension_change_added':
      returnState = {
        ...state,
        familyPensionChanges: [...state.familyPensionChanges, emptyFamilyPensionChange()],
      };
      break;
    case 'family_pension_change_removed':
      returnState = {
        ...state,
        familyPensionChanges: state.familyPensionChanges.filter(
          (_, index) => index !== action.payload
        ),
      };
      break;
    case 'family_pension_change_date_changed':
      returnState = {
        ...state,
        familyPensionChanges: state.familyPensionChanges.map((change, index) =>
          index === action.payload.index
            ? {
                ...change,
                effectiveDate: { value: action.payload.value, isValid: false, error: '' },
              }
            : change
        ),
      };
      break;
    case 'family_pension_change_amount_changed':
      returnState = {
        ...state,
        familyPensionChanges: state.familyPensionChanges.map((change, index) =>
          index === action.payload.index
            ? { ...change, amount: numberChanged(action.payload.value, 'Family pension') }
            : change
        ),
      };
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
  const familyPensionChanges = validateFamilyPensionChanges(
    state.familyPensionChanges,
    state.familyPensionPeriod.value,
    state.familyPensionDate.value
  );
  const validatedState = { ...state, familyPensionChanges };
  const familyPensionInputsValid =
    state.pensionType.isValid &&
    (!isFamilyPension ||
      (state.familyPensionPeriod.isValid &&
        state.familyPensionStartingAmount.isValid &&
        familyPensionChanges.every(
          (change) => change.effectiveDate.isValid && change.amount.isValid
        ) &&
        (!hasPost2019FamilyPension || state.familyPensionDate.isValid)));
  const isServicePension = state.pensionType.value === 'service';
  const basicPensionRequired = isServicePension || hasPost2019FamilyPension;

  if (
    (!basicPensionRequired || state.basicPension.isValid) &&
    (!isServicePension || state.retirementCategory.isValid) &&
    (isFamilyPension || state.commutation.isValid) &&
    familyPensionInputsValid
  ) {
    const currentPension = isFamilyPension
      ? parseInt(
          familyPensionChanges.length
            ? familyPensionChanges[familyPensionChanges.length - 1].amount.value
            : state.familyPensionStartingAmount.value,
          10
        )
      : parseInt(state.basicPension.value, 10);
    const commutation = isFamilyPension ? 0 : parseInt(state.commutation.value, 10);
    const dec2026Pension = calculateDec2026Pension(
      state.retirementYearIndex,
      currentPension,
      commutation
    );
    const jan2027Pension = calculateJan2027Pension(
      state.retirementYearIndex,
      currentPension,
      commutation
    );
    const arrearsBreakdown = isFamilyPension
      ? calculateArrearsWithFamilyPension(
          state.retirementYearIndex,
          hasPost2019FamilyPension ? parseInt(state.basicPension.value, 10) : currentPension,
          parseInt(state.familyPensionStartingAmount.value, 10),
          hasPost2019FamilyPension ? state.familyPensionDate.value : null,
          familyPensionChanges.map((change) => ({
            effectiveDate: change.effectiveDate.value,
            amount: parseInt(change.amount.value, 10),
          }))
        )
      : null;
    const arrears = isFamilyPension
      ? arrearsBreakdown.beforeFamilyPension + arrearsBreakdown.afterFamilyPension
      : calculateArrears(state.retirementYearIndex, currentPension);
    const arrearsByFinancialYear = calculateArrearsByFinancialYear(
      state.retirementYearIndex,
      isFamilyPension && hasPost2019FamilyPension
        ? parseInt(state.basicPension.value, 10)
        : currentPension,
      isFamilyPension
        ? {
            startingAmount: parseInt(state.familyPensionStartingAmount.value, 10),
            transitionDate: hasPost2019FamilyPension ? state.familyPensionDate.value : null,
            changes: familyPensionChanges.map((change) => ({
              effectiveDate: change.effectiveDate.value,
              amount: parseInt(change.amount.value, 10),
            })),
          }
        : undefined
    );

    return {
      ...validatedState,
      drCalculated: true,
      dec2026: dec2026Pension,
      jan2027: {
        ...jan2027Pension,
        arrears,
      },
      arrearsBreakdown: isFamilyPension && hasPost2019FamilyPension ? arrearsBreakdown : null,
      arrearsByFinancialYear,
    };
  }
  return {
    ...validatedState,
    drCalculated: false,
    dec2026: null,
    jan2027: null,
    arrearsBreakdown: null,
    arrearsByFinancialYear: null,
  };
}
