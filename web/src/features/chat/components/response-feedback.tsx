import { useState } from 'react';
import type { FeedbackReaction } from '../types/feedback';
import { FeedbackReactionButtons } from './feedback-reaction-buttons';

export function ResponseFeedback() {
  const [selected, setSelected] = useState<FeedbackReaction | null>(null);

  function selectReaction(reaction: FeedbackReaction) {
    setSelected((current) => (current === reaction ? null : reaction));
  }

  return (
    <FeedbackReactionButtons selected={selected} onSelect={selectReaction} />
  );
}
