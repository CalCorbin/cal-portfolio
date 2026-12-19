import { useRef, useState } from 'react';

import Header from '../../components/Header/Header';
import CATPHRASES from '../../constants/catPhrases';
import PROJECTS from '../../constants/projects';
import ROUTES from '../../constants/routes';
import MetaDataTags from '../MetaDataTags/MetaDataTags';
import styles from './CatChat.module.css';
import ChatForm from './ChatForm';
import ChatMessages from './ChatMessages';

import type { ChatAuthor, ChatMessage } from './types';

const catChatData = PROJECTS.find((project) => project.link === ROUTES.CATCHAT);

const CAT_REPLY_DELAY_MS = 2000;

const randomInt = (value: number) => Math.floor(Math.random() * value);

const CatChat = () => {
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const pendingCatReply = useRef<ReturnType<typeof setTimeout>>(undefined);

  const addMessage = (author: ChatAuthor, message: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US');
    setChat((history) => [
      ...history,
      { id: history.length, author, message, timestamp },
    ]);
  };

  const sendMessage = (message: string) => {
    addMessage('You', message);
    clearTimeout(pendingCatReply.current);
    pendingCatReply.current = setTimeout(() => {
      addMessage('Cat', CATPHRASES[randomInt(CATPHRASES.length)]);
    }, CAT_REPLY_DELAY_MS);
  };

  return (
    <div data-testid="cat-chat-page" className={styles['cat-chat-page']}>
      {catChatData ? (
        <MetaDataTags
          title={catChatData.title}
          description={catChatData.description}
          image={catChatData.img}
          url={`https://calcorbin.com${catChatData.link}`}
        />
      ) : null}
      <Header
        title="Cat Chat"
        repoLink="https://github.com/CalCorbin/cal-portfolio/blob/main/src/components/CatChat/CatChat.tsx"
      />
      <div className={styles['chat-container']}>
        <ChatMessages chat={chat} />
        <ChatForm onSend={sendMessage} />
      </div>
    </div>
  );
};

export default CatChat;
