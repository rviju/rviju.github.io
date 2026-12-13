import {
  createBasicPensionChangedAction,
  createCommutationChangedAction,
  createFamilyPensionChangedAction,
  createFamilyPensionDateChangedAction,
  createFamilyPensionPeriodChangedAction,
  createPensionTypeChangedAction,
  DrCalculatorFormReducer,
  initialDrCalculatorFormState,
} from '../reducer';

describe('DR calculator pension input flow', () => {
  it('requires a pension type and defaults service commutation to zero', () => {
    let state = initialDrCalculatorFormState;
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('service'));
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension);

    state = DrCalculatorFormReducer(state, createCommutationChangedAction('500'));
    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension - 500);
  });

  it('calculates pre-March-2019 family pension without commutation or transition details', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    state = DrCalculatorFormReducer(state, createFamilyPensionPeriodChangedAction('before'));
    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));

    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.basicPension).toBe(10000);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension);
    expect(state.arrearsBreakdown).toBeNull();
  });

  it('requires retirement pension, move date, and present family pension after March 2019', () => {
    let state = initialDrCalculatorFormState;
    state = DrCalculatorFormReducer(state, createPensionTypeChangedAction('family'));
    state = DrCalculatorFormReducer(state, createFamilyPensionPeriodChangedAction('after'));
    state = DrCalculatorFormReducer(state, createBasicPensionChangedAction('10000'));
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createFamilyPensionDateChangedAction('2020-05'));
    expect(state.drCalculated).toBe(false);

    state = DrCalculatorFormReducer(state, createFamilyPensionChangedAction('8000'));
    expect(state.drCalculated).toBe(true);
    expect(state.dec2026.basicPension).toBe(8000);
    expect(state.dec2026.netPension).toBe(state.dec2026.grossPension);
    expect(state.arrearsBreakdown).not.toBeNull();
  });
});
