import type { Message } from '../types';

interface TypingProps {
  message: Message;
}

function TypingComponent ({ message }: TypingProps) {
  return (
    <li className="clearfix">
      <div className="message-data align-left">
        <span className="message-data-name">
          <i className="fa fa-circle online"></i> {message.from.name}
        </span>
        <span className="message-data-time">{message.time}</span>
      </div>
      <div className="message my-message">
        печатает...
      </div>
    </li>
  );
}

export default TypingComponent;