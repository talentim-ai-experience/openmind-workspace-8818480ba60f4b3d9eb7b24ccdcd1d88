// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { FeedbackReactionButtons } from './feedback-reaction-buttons';
import { ResponseFeedback } from './response-feedback';

afterEach(cleanup);

describe('feedback reactions', () => {
  it('keeps each button labeled and exposes its selection as a pressed state', () => {
    render(<ResponseFeedback />);
    const helpful = screen.getByRole('button', { name: 'Helpful response' });
    const unhelpful = screen.getByRole('button', {
      name: 'Unhelpful response',
    });

    expect(helpful.getAttribute('aria-label')).toBe('Helpful response');
    expect(unhelpful.getAttribute('aria-label')).toBe('Unhelpful response');
    expect(helpful.getAttribute('aria-pressed')).toBe('false');
    expect(unhelpful.getAttribute('aria-pressed')).toBe('false');

    fireEvent.keyDown(helpful, { key: 'Enter' });
    expect(helpful.getAttribute('aria-pressed')).toBe('true');
    expect(unhelpful.getAttribute('aria-pressed')).toBe('false');

    fireEvent.keyDown(unhelpful, { key: ' ' });
    expect(helpful.getAttribute('aria-pressed')).toBe('false');
    expect(unhelpful.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(unhelpful);
    expect(helpful.getAttribute('aria-pressed')).toBe('false');
    expect(unhelpful.getAttribute('aria-pressed')).toBe('false');
  });

  it.each([
    { key: 'Enter', label: 'Helpful response', reaction: 'helpful' },
    { key: ' ', label: 'Unhelpful response', reaction: 'unhelpful' },
  ])('activates $label once on $key and cancels the default action', (test) => {
    const onSelect = vi.fn();
    render(<FeedbackReactionButtons selected={null} onSelect={onSelect} />);
    const button = screen.getByRole('button', { name: test.label });

    expect(button).toBeInstanceOf(HTMLButtonElement);
    expect(button.tabIndex).toBe(0);
    button.focus();
    expect(document.activeElement).toBe(button);

    expect(fireEvent.keyDown(button, { key: 'Tab' })).toBe(true);
    expect(onSelect).not.toHaveBeenCalled();
    expect(fireEvent.keyDown(button, { key: test.key })).toBe(false);
    expect(fireEvent.keyDown(button, { key: test.key, repeat: true })).toBe(
      false,
    );
    fireEvent.keyUp(button, { key: test.key });

    expect(onSelect).toHaveBeenCalledExactlyOnceWith(test.reaction);
  });
});
