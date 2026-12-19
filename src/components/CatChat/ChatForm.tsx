import { useState } from 'react';

import styles from './CatChat.module.css';

interface ChatFormProps {
  onSend: (message: string) => void;
}

const ChatForm = ({ onSend }: ChatFormProps) => {
  const [draftMessage, setDraftMessage] = useState('');

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSend(draftMessage);
    setDraftMessage('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <hr />
      <div className={styles['chat-input']}>
        <input
          type="text"
          value={draftMessage}
          placeholder="Press enter to send..."
          onChange={(e) => {
            setDraftMessage(e.target.value);
          }}
          data-testid="chat-input"
        />
        <button
          type="submit"
          disabled={draftMessage.length <= 0}
          data-testid="send-button"
        >
          Send
        </button>
      </div>
    </form>
  );
};

export default ChatForm;
