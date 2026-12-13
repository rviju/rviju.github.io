export interface DrTableRowType {
  dateIndex: number;
  upTo: number;
  baseIndex: number;
  factor: number;
}

export type FieldValidation =
  | {
      isValid: true;
    }
  | {
      isValid: false;
      error: string;
    };

export type Field<T> = {
  value: T;
} & FieldValidation;

export type PensionPeriodResult = {
  dearnessRelief: number;
  exGratia: number;
  grossPension: number;
  netPension: number;
  additionalExgratia: number;
};

export type Jan2027PensionResult = PensionPeriodResult & {
  basicPension: number;
  arrears: number;
};

export type ArrearsBreakdown = {
  beforeFamilyPension: number;
  afterFamilyPension: number;
};

export type DrCalculatorFormState = {
  basicPension: Field<string>;
  retirementYearIndex: number;
  commutation: Field<string>;
  familyPensionTransition: Field<'yes' | 'no' | ''>;
  familyPensionDate: Field<string>;
  familyPension: Field<string>;
  dec2026: PensionPeriodResult | null;
  jan2027: Jan2027PensionResult | null;
  arrearsBreakdown: ArrearsBreakdown | null;
  yearOptions: Array<string>;
  drCalculated: boolean;
};

export type BasicPensionChangedAction = {
  type: 'basic_pension_changed';
  payload: string;
};

export type CommutationChangedAction = {
  type: 'commutation_changed';
  payload: string;
};

export type RetirementYearChangedAction = {
  type: 'retirement_year_changed';
  payload: { retirementYearIndex: number };
};

export type FamilyPensionTransitionChangedAction = {
  type: 'family_pension_transition_changed';
  payload: 'yes' | 'no' | '';
};

export type FamilyPensionDateChangedAction = {
  type: 'family_pension_date_changed';
  payload: string;
};

export type FamilyPensionChangedAction = {
  type: 'family_pension_changed';
  payload: string;
};

export type ResetAction = {
  type: 'reset';
};

export type DrActionPayLoad =
  | BasicPensionChangedAction
  | CommutationChangedAction
  | RetirementYearChangedAction
  | FamilyPensionTransitionChangedAction
  | FamilyPensionDateChangedAction
  | FamilyPensionChangedAction
  | ResetAction;
