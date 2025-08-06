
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
  const progressContainerRef = React.useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [currentTime, setCurrentTime] = React.useState(0);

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

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && progressContainerRef.current && duration) {
      const rect = progressContainerRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const percentage = clickX / width;
      audioRef.current.currentTime = duration * percentage;
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds === Infinity) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const MessageStatus = () => {
    if (isUser) {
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
            <button onClick={togglePlayPause} className="text-white p-1">
              {isPlaying ? <PauseIcon className="w-6 h-6"/> : <PlayIcon className="w-6 h-6"/>}
            </button>
            <div className="flex items-center space-x-2 flex-1">
                <div 
                    ref={progressContainerRef} 
                    onClick={handleSeek}
                    className="w-full h-2 bg-white/30 rounded-full cursor-pointer group flex items-center"
                >
                    <div 
                        className="h-2 bg-white rounded-full relative" 
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full transition-opacity opacity-0 group-hover:opacity-100"></div>
                    </div>
                </div>
                <span className="text-xs text-white/80 w-10 text-center">
                    { formatTime(isPlaying ? currentTime : duration) }
                </span>
            </div>
            <audio 
              ref={audioRef} 
              src={message.audioUrl} 
              onEnded={() => { setIsPlaying(false); setProgress(0); setCurrentTime(0); }}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              className="hidden"
            ></audio>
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
