import type { ReactNode } from 'react';

export type ConversationMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

export type ConversationMessageItemProps = {
  message: ConversationMessage;
  actions?: ReactNode;
};

export type ConversationMessageListProps = {
  messages: ConversationMessage[];
  pending?: ReactNode;
  renderMessageActions?: (message: ConversationMessage) => ReactNode;
};
