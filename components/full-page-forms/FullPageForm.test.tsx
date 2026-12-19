import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import FullPageForm, { Frame } from './FullPageForm';

describe('FullPageForm', () => {
  let container: HTMLDivElement;
  let focusSpy: jest.SpyInstance;

  beforeEach(() => {
    focusSpy = jest.spyOn(HTMLElement.prototype, 'focus');
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    focusSpy.mockRestore();
    act(() => {
      ReactDOM.unmountComponentAtNode(container);
    });
    container.remove();
  });

  it('marks only the active frame as available during navigation', () => {
    act(() => {
      ReactDOM.render(
        <FullPageForm onClose={jest.fn()} onSubmit={jest.fn()}>
          <Frame>
            <div>Retirement pension</div>
            <input aria-label="Retirement pension amount" />
          </Frame>
          <Frame>
            <div>Retirement period</div>
            <input aria-label="Retirement period input" />
          </Frame>
        </FullPageForm>,
        container
      );
    });

    expect(container.querySelectorAll('li:not([aria-hidden="true"])')).toHaveLength(1);
    expect(container.querySelector('li[data-state="active"]')?.textContent).toContain(
      'Retirement pension'
    );

    focusSpy.mockClear();
    act(() => {
      container.querySelector<HTMLButtonElement>('button[data-next="true"]')?.click();
    });

    expect(container.querySelectorAll('li:not([aria-hidden="true"])')).toHaveLength(1);
    expect(container.querySelector('li[data-state="active"]')?.textContent).toContain(
      'Retirement period'
    );
    expect(document.activeElement).toBe(
      container.querySelector('input[aria-label="Retirement period input"]')
    );
    expect(focusSpy).toHaveBeenLastCalledWith({ preventScroll: true });
  });
});
