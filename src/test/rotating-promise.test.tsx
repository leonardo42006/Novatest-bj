import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RotatingPromise } from '@/components/rotating-promise';

function setup(reduced = false) {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', vi.fn(() => ({
    matches: reduced,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })));
  return render(<RotatingPromise />);
}

function currentWord(container: HTMLElement) {
  return container.querySelector('.promise-current')?.textContent;
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('RotatingPromise', () => {
  it('advances in the requested order every 2.5 seconds and loops', () => {
    const { container } = setup();
    expect(currentWord(container)).toBe('Sur mesure');
    act(() => { vi.advanceTimersByTime(2499); });
    expect(currentWord(container)).toBe('Sur mesure');
    act(() => { vi.advanceTimersByTime(1); });
    expect(currentWord(container)).toBe('100% vous');
    for (const word of ['100% local', 'Clé en main', 'Sans surprise', 'Pensé pour vous', 'Sur mesure']) {
      act(() => { vi.advanceTimersByTime(2500); });
      expect(currentWord(container)).toBe(word);
    }
  });

  it('rotates automatically without a pause control', () => {
    const { container } = setup();
    act(() => { vi.advanceTimersByTime(2500); });
    expect(currentWord(container)).toBe('100% vous');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('does not start automatically with reduced motion', () => {
    const { container } = setup(true);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(currentWord(container)).toBe('Sur mesure');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
