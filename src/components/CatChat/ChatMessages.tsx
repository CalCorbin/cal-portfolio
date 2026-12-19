import styles from './CatChat.module.css';

import type { ChatMessage } from './types';

interface ChatMessagesProps {
  chat: ChatMessage[];
}

const scrollIntoView = (node: HTMLDivElement | null) => {
  node?.scrollIntoView({ behavior: 'smooth' });
};

const ChatMessages = ({ chat }: ChatMessagesProps) => (
  <div className={styles.messages}>
    {chat.length > 0 ? (
      chat.map((chatMessage) => (
        <div
          key={chatMessage.id}
          ref={scrollIntoView}
          className={`${styles.message} ${
            chatMessage.author === 'You' ? styles.sender : styles.cat
          }`}
          data-testid={`${chatMessage.author}-${chatMessage.id}`}
        >
          {chatMessage.message}
          <div>
            Sent by {chatMessage.author} at {chatMessage.timestamp}
          </div>
        </div>
      ))
    ) : (
      <div>Say something to the cat...</div>
    )}
  </div>
);

export default ChatMessages;
