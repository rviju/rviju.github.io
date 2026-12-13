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

export type DrCalculatorFormState = {
  basicPension: Field<string>;
  retirementYearIndex: number;
  commutation: Field<string>;
  dec2026: PensionPeriodResult | null;
  jan2027: Jan2027PensionResult | null;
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

export type ResetAction = {
  type: 'reset';
};

export type DrActionPayLoad =
  | BasicPensionChangedAction
  | CommutationChangedAction
  | RetirementYearChangedAction
  | ResetAction;
