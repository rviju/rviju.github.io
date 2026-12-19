import {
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

  it('uses the selected service category for BPS periods without changing the calculation index', () => {
    let state = DrCalculatorFormReducer(
      initialDrCalculatorFormState,
      createPensionTypeChangedAction('service')
    );
    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('officer'));
    state = DrCalculatorFormReducer(state, createRetirementYearChangedAction(2));

    expect(state.yearOptions[1]).toBe('6th BPS Period: 01.07.1993 - 31.03.1998');

    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.drCalculated).toBe(true);
    const officerResult = state.dec2026;

    state = DrCalculatorFormReducer(state, createRetirementCategoryChangedAction('awardStaff'));
    expect(state.yearOptions[1]).toBe('6th BPS Period: 01.11.1992 - 31.03.1998');
    expect(state.retirementYearIndex).toBe(2);
    expect(state.dec2026).toEqual(officerResult);
  });

  it('calculates pre-March-2019 family pension from its March 2019 amount', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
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

  it('rejects change events that are not later than the previous event', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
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
