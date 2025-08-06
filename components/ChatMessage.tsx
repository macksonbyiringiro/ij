
import React from 'react';
import { Message } from '../types';
import { CheckIcon, DoubleCheckIcon, PlayIcon, PauseIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
  highlight?: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, highlight }) => {
  const isUser = message.sender === 'user';
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const MessageStatus = () => {
    if(isUser) {
        switch (message.status) {
            case 'sending':
                return <CheckIcon className="w-4 h-4 ml-1 text-gray-400" />;
            case 'sent':
                return <CheckIcon className="w-4 h-4 ml-1 text-gray-400" />;
            case 'read':
                return <DoubleCheckIcon className="w-4 h-4 ml-1 text-blue-500" />;
            default:
                return <CheckIcon className="w-4 h-4 ml-1 text-gray-400" />;
        }
    }
    return null;
  };

  const renderContent = () => {
    switch (message.type) {
      case 'image':
        return (
          <div className="flex flex-col">
            <img src={message.imageUrl} alt={message.text || 'User upload'} className="rounded-lg max-w-xs mb-1" />
            {message.text && <p>{message.text}</p>}
          </div>
        );
      case 'voice':
        return (
          <div className="flex items-center space-x-2">
            <button onClick={togglePlayPause} className="text-white">
              {isPlaying ? <PauseIcon className="w-6 h-6"/> : <PlayIcon className="w-6 h-6"/>}
            </button>
            <div className="w-40 h-1 bg-white/50 rounded-full">
                <div className="w-1/3 h-full bg-white rounded-full"></div>
            </div>
            <audio ref={audioRef} src={message.audioUrl} onEnded={() => setIsPlaying(false)} className="hidden"></audio>
          </div>
        );
      case 'text':
      default:
        if (highlight?.trim() && message.text?.toLowerCase().includes(highlight.toLowerCase())) {
          const regex = new RegExp(`(${highlight})`, 'gi');
          const parts = message.text.split(regex);
          return (
            <p className="whitespace-pre-wrap">
              {parts.map((part, index) =>
                part.toLowerCase() === highlight.toLowerCase() ? (
                  <mark key={index} className="bg-yellow-300 dark:bg-yellow-500 rounded-sm text-black">
                    {part}
                  </mark>
                ) : (
                  part
                )
              )}
            </p>
          );
        }
        return <p className="whitespace-pre-wrap">{message.text}</p>;
    }
  };
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`rounded-lg px-3 py-2 max-w-lg shadow ${
          isUser
            ? 'bg-light-chat-bubble-me dark:bg-dark-chat-bubble-me'
            : 'bg-light-chat-bubble-ai dark:bg-dark-chat-bubble-ai'
        }`}
      >
        <div className={`flex flex-col ${message.type === 'voice' ? 'text-white' : ''}`}>
            {renderContent()}
            <div className="flex justify-end items-center mt-1">
                <span className={`text-xs ${isUser ? 'text-gray-500 dark:text-gray-400' : 'text-gray-500 dark:text-dark-text-secondary'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <MessageStatus />
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
