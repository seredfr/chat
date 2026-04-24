import type { Message } from '../types';
import MessageComponent from './Message';
import ResponseComponent from './Response';
import TypingComponent  from './Typing';

interface MessageHistoryProps {
  list?: Message[];
}

function MessageHistory({ list = [] }: MessageHistoryProps) {
  if (list.length === 0) {
    return null;
  }

  const renderMessage = (msg: Message) => {
    switch (msg.type) {
      case 'message':
        return <MessageComponent key={msg.id} message={msg} />;
      case 'response':
        return <ResponseComponent key={msg.id} message={msg} />;
      case 'typing':
        return <TypingComponent  key={msg.id} message={msg} />;
      default:
        return null;
    }
  };

  return (
    <ul>
      {list.map(renderMessage)}
    </ul>
  );
}

export default MessageHistory;