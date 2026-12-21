import { useEffect, useRef } from 'react';
import type { ConversationMessageListProps } from './conversation-message.types';
import { ConversationMessageItem } from './conversation-message-item';
export function ConversationMessageList({
  messages,
  pending,
  renderMessageActions,
}: ConversationMessageListProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nearBottom = useRef(true);
  useEffect(() => {
    if (nearBottom.current)
      endRef.current?.scrollIntoView?.({
        block: 'end',
        behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)')
          .matches
          ? 'instant'
          : 'smooth',
      });
  }, [messages.length, Boolean(pending)]);
  return (
    <div
      ref={scrollRef}
      className="conversation-scroll"
      onScroll={() => {
        const el = scrollRef.current;
        if (el)
          nearBottom.current =
            el.scrollHeight - el.scrollTop - el.clientHeight < 120;
      }}
    >
      <div
        className="conversation-content"
        role="log"
        aria-label="Conversation"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((message) => (
          <ConversationMessageItem
            key={message.id}
            message={message}
            actions={renderMessageActions?.(message)}
          />
        ))}
        {pending}
        <div ref={endRef} />
      </div>
    </div>
  );
}
