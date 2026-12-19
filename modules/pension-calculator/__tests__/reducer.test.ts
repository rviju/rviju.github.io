import {
  createAdditionalPensionChangedAction,
  createAdditionalPensionChoiceChangedAction,
  createBasicPensionChangedAction,
  createCommutationChangedAction,
  createFamilyPensionChangeAddedAction,
  createFamilyPensionChangeAmountChangedAction,
  createFamilyPensionChangeDateChangedAction,
  createFamilyPensionDateChangedAction,
  createFamilyPensionPeriodChangedAction,
  createFamilyPensionStartingAmountChangedAction,
  createPensionTypeChangedAction,
  createRetirementCategoryChangedAction,
  createRetirementYearChangedAction,
  DrCalculatorFormReducer,
  initialDrCalculatorFormState,
} from '../reducer';

describe('DR calculator pension input flow', () => {
  it('adds revised additional pension only to service pension and excludes it from family pension', () => {
    let state = DrCalculatorFormReducer(
      initialDrCalculatorFormState,
      createPensionTypeChangedAction('service')
    );
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    state = DrCalculatorFormReducer(state, createAdditionalPensionChoiceChangedAction('yes'));
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createAdditionalPensionChangedAction('1000'));
    expect(state.drCalculated).toBe(true);
    expect(state.dec2026?.additionalPension).toBe(1000);
    expect(state.jan2027?.additionalPension).toBeGreaterThan(1000);
    expect(state.jan2027?.basicPension).toBeGreaterThan((state.dec2026?.basicPension ?? 0) * 28.82);

    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    expect(state.additionalPensionChoice.value).toBe('');
    expect(state.additionalPension.value).toBe('0');
  });

  it('requires a pension type and defaults service commutation to zero', () => {
    let state = initialDrCalculatorFormState;
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('service'));
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension);

    state = DrCalculatorFormReducer(state, createCommutationChangedAction('500'));
    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension - 500);
  });

  it('uses the selected service category without changing the calculation index', () => {
    let state = DrCalculatorFormReducer(
      initialDrCalculatorFormState,
      createPensionTypeChangedAction('service')
    );
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createRetirementYearChangedAction(2));

    expect(state.yearOptions[1]).toBe('Between 01-Jul-1993 and 31-Mar-1998');

    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.drCalculated).toBe(true);
    const officerResult = state.dec2026;

    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('awardStaff'));
    expect(state.yearOptions[1]).toBe('Between 01-Nov-1992 and 31-Mar-1998');
    expect(state.retirementYearIndex).toBe(2);
    expect(state.dec2026).toEqual(officerResult);
  });

  it('calculates pre-March-2019 family pension from its March 2019 amount', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createFamilyPensionPeriodChangedAction('before'));
    state = DrCalculatorFormReducer(state, createFamilyPensionStartingAmountChangedAction('10000'));

    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.basicPension).toBe(10000);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension);
    expect(state.arrearsBreakdown).toBeNull();
  });

  it('uses the latest family-pension change amount for projection and arrears', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createFamilyPensionPeriodChangedAction('after'));
    state = DrCalculatorFormReducer(state, createFamilyPensionDateChangedAction('2020-05'));
    state = DrCalculatorFormReducer(state, createFamilyPensionStartingAmountChangedAction('8000'));
    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.drCalculated).toBe(true);

    state = DrCalculatorFormReducer(state, createFamilyPensionChangeAddedAction());
    expect(state.drCalculated).toBe(false);
    state = DrCalculatorFormReducer(
      state,
      createFamilyPensionChangeDateChangedAction(0, '2022-01')
    );
    state = DrCalculatorFormReducer(state, createFamilyPensionChangeAmountChangedAction(0, '7000'));

    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.basicPension).toBe(7000);
    expect(state.arrearsBreakdown).not.toBeNull();
  });

  it('includes additional pension in pre-family arrears but not in family-pension projections', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createFamilyPensionPeriodChangedAction('after'));
    state = DrCalculatorFormReducer(state, createFamilyPensionDateChangedAction('2020-05'));
    state = DrCalculatorFormReducer(state, createFamilyPensionStartingAmountChangedAction('8000'));
    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.additionalPensionChoice.value).toBe('no');

    const withoutAdditionalPensionArrears = state.arrearsBreakdown?.beforeFamilyPension;
    state = DrCalculatorFormReducer(state, createAdditionalPensionChoiceChangedAction('yes'));
    state = DrCalculatorFormReducer(state, createAdditionalPensionChangedAction('1000'));

    expect(state.drCalculated).toBe(true);
    expect(state.dec2026?.basicPension).toBe(8000);
    expect(state.dec2026?.additionalPension).toBeUndefined();
    expect(state.arrearsBreakdown?.beforeFamilyPension).toBeGreaterThan(
      withoutAdditionalPensionArrears ?? 0
    );
    expect(state.arrearsByFinancialYear?.some((year) => year.servicePensionArrears > 0)).toBe(true);
  });

  it('rejects change events that are not later than the previous event', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createFamilyPensionPeriodChangedAction('before'));
    state = DrCalculatorFormReducer(state, createFamilyPensionStartingAmountChangedAction('10000'));
    state = DrCalculatorFormReducer(state, createFamilyPensionChangeAddedAction());
    state = DrCalculatorFormReducer(
      state,
      createFamilyPensionChangeDateChangedAction(0, '2022-01')
    );
    state = DrCalculatorFormReducer(state, createFamilyPensionChangeAmountChangedAction(0, '9000'));
    state = DrCalculatorFormReducer(state, createFamilyPensionChangeAddedAction());
    state = DrCalculatorFormReducer(
      state,
      createFamilyPensionChangeDateChangedAction(1, '2021-12')
    );
    state = DrCalculatorFormReducer(state, createFamilyPensionChangeAmountChangedAction(1, '8000'));

    expect(state.drCalculated).toBe(false);
    expect(state.familyPensionChanges[1].effectiveDate.isValid).toBe(false);
  });
});
