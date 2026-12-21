import { ThumbsDown, ThumbsUp } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { Button } from '../../../components/system';
import { CHAT_COPY as COPY } from '../constants/copy';
import type { FeedbackReactionButtonsProps } from '../types/feedback';

const REACTIONS = [
  { value: 'helpful', label: COPY.helpfulResponse, Icon: ThumbsUp },
  { value: 'unhelpful', label: COPY.unhelpfulResponse, Icon: ThumbsDown },
] as const;

export function FeedbackReactionButtons({
  selected,
  onSelect,
}: FeedbackReactionButtonsProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;

    event.preventDefault();
    if (!event.repeat) event.currentTarget.click();
  }

  return (
    <div className="message-feedback">
      {REACTIONS.map(({ value, label, Icon }) => (
        <Button
          key={value}
          type="button"
          variant="ghost"
          size="icon"
          aria-label={label}
          aria-pressed={selected === value}
          onClick={() => onSelect(value)}
          onKeyDown={handleKeyDown}
        >
          <Icon aria-hidden="true" size={16} />
        </Button>
      ))}
    </div>
  );
}
