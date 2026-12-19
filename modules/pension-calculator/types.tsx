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
  basicPension: number;
  additionalPension?: number;
  dearnessRelief: number;
  exGratia: number;
  grossPension: number;
  netPension: number;
  additionalExgratia: number;
};

export type Jan2027PensionResult = PensionPeriodResult & {
  arrears: number;
};

export type ArrearsBreakdown = {
  beforeFamilyPension: number;
  afterFamilyPension: number;
};

export type FinancialYearArrears = {
  financialYear: string;
  arrears: number;
  servicePensionArrears: number;
  familyPensionArrears: number;
};

export type PensionReportInputs = {
  pensionType: 'service' | 'family';
  retirementCategory: RetirementCategory;
  basicPension: string;
  additionalPensionChoice?: 'yes' | 'no' | '';
  additionalPension?: string;
  retirementPeriod: string;
  commutation: string;
  familyPensionPeriod: 'before' | 'after' | '';
  familyPensionDate: string;
  familyPensionStartingAmount: string;
  familyPensionChanges: Array<{ effectiveDate: string; amount: string }>;
};

export type RetirementCategory = 'officer' | 'awardStaff' | '';

export type FamilyPensionArrearsInputs = {
  startingAmount: number;
  transitionDate: string | null;
  changes: Array<{ effectiveDate: string; amount: number }>;
};

export type FamilyPensionChange = {
  effectiveDate: Field<string>;
  amount: Field<string>;
};

export type DrCalculatorFormState = {
  pensionType: Field<'service' | 'family' | ''>;
  retirementCategory: Field<RetirementCategory>;
  basicPension: Field<string>;
  additionalPensionChoice: Field<'yes' | 'no' | ''>;
  additionalPension: Field<string>;
  retirementYearIndex: number;
  commutation: Field<string>;
  familyPensionPeriod: Field<'before' | 'after' | ''>;
  familyPensionDate: Field<string>;
  familyPensionStartingAmount: Field<string>;
  familyPensionChanges: FamilyPensionChange[];
  dec2026: PensionPeriodResult | null;
  jan2027: Jan2027PensionResult | null;
  arrearsBreakdown: ArrearsBreakdown | null;
  arrearsByFinancialYear: FinancialYearArrears[] | null;
  yearOptions: Array<string>;
  drCalculated: boolean;
};

export type PensionTypeChangedAction = {
  type: 'pension_type_changed';
  payload: 'service' | 'family' | '';
};

export type RetirementCategoryChangedAction = {
  type: 'retirement_category_changed';
  payload: RetirementCategory;
};

export type BasicPensionChangedAction = {
  type: 'basic_pension_changed';
  payload: string;
};

export type AdditionalPensionChoiceChangedAction = {
  type: 'additional_pension_choice_changed';
  payload: 'yes' | 'no' | '';
};

export type AdditionalPensionChangedAction = {
  type: 'additional_pension_changed';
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

export type FamilyPensionPeriodChangedAction = {
  type: 'family_pension_period_changed';
  payload: 'before' | 'after' | '';
};

export type FamilyPensionDateChangedAction = {
  type: 'family_pension_date_changed';
  payload: string;
};

export type FamilyPensionStartingAmountChangedAction = {
  type: 'family_pension_starting_amount_changed';
  payload: string;
};

export type FamilyPensionChangeAddedAction = {
  type: 'family_pension_change_added';
};

export type FamilyPensionChangeRemovedAction = {
  type: 'family_pension_change_removed';
  payload: number;
};

export type FamilyPensionChangeDateChangedAction = {
  type: 'family_pension_change_date_changed';
  payload: { index: number; value: string };
};

export type FamilyPensionChangeAmountChangedAction = {
  type: 'family_pension_change_amount_changed';
  payload: { index: number; value: string };
};

export type ResetAction = {
  type: 'reset';
};

export type DrActionPayLoad =
  | PensionTypeChangedAction
  | RetirementCategoryChangedAction
  | BasicPensionChangedAction
  | AdditionalPensionChoiceChangedAction
  | AdditionalPensionChangedAction
  | CommutationChangedAction
  | RetirementYearChangedAction
  | FamilyPensionPeriodChangedAction
  | FamilyPensionDateChangedAction
  | FamilyPensionStartingAmountChangedAction
  | FamilyPensionChangeAddedAction
  | FamilyPensionChangeRemovedAction
  | FamilyPensionChangeDateChangedAction
  | FamilyPensionChangeAmountChangedAction
  | ResetAction;
