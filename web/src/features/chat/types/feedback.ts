export type FeedbackState = {
  isRated: (messageId: string) => boolean;
  markAsRated: (messageId: string) => void;
  clearRated: () => void;
};

export type FeedbackReaction = 'helpful' | 'unhelpful';

export type FeedbackReactionButtonsProps = {
  selected: FeedbackReaction | null;
  onSelect: (reaction: FeedbackReaction) => void;
};
