
import React, { useState, useRef } from 'react';
import { SendIcon, PaperclipIcon, MicIcon, StopIcon } from './Icons';
import useVoiceRecorder from '../hooks/useVoiceRecorder';

interface ChatInputProps {
  onSendMessage: (text: string, file?: File) => void;
  onSendVoiceMessage: (audioUrl: string) => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, onSendVoiceMessage, disabled }) => {
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isRecording, startRecording, stopRecording, recordingTime, recordedUrl } = useVoiceRecorder();

  const handleSend = () => {
    if (disabled || (!text.trim() && !file)) return;
    onSendMessage(text.trim(), file as File);
    setText('');
    setFile(null);
    if(fileInputRef.current) fileInputRef.current.value = "";
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      // Optional: auto-focus on text input after selecting a file
      // to encourage adding a caption.
    }
  };

  const handleVoiceSend = async () => {
    const url = await stopRecording();
    if(url) {
        onSendVoiceMessage(url);
    }
  };

  return (
    <div className="p-3 bg-light-bg-panel-header dark:bg-dark-bg-panel-header flex items-center space-x-3">
      <button 
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled}
        className="text-gray-500 dark:text-dark-text-secondary hover:text-gray-700 dark:hover:text-dark-text disabled:opacity-50"
      >
        <PaperclipIcon className="w-6 h-6" />
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      
      <div className="flex-1 relative">
        {isRecording ? (
          <div className="flex items-center justify-between w-full h-11 px-4 bg-white dark:bg-dark-bg-panel rounded-lg">
            <div className="flex items-center text-red-500">
              <MicIcon className="w-5 h-5 mr-2 animate-pulse" />
              <span>Recording...</span>
            </div>
            <span className="font-mono text-sm">{new Date(recordingTime * 1000).toISOString().substr(14, 5)}</span>
          </div>
        ) : (
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={disabled ? "Select a Gemini chat to start" : (file ? `Caption for ${file.name}` : "Type a message")}
            rows={1}
            disabled={disabled}
            className="w-full p-2.5 pr-10 border-none rounded-lg resize-none bg-white dark:bg-dark-bg-panel focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
            style={{ maxHeight: '100px' }}
          />
        )}
      </div>

      {text || file ? (
        <button
          onClick={handleSend}
          disabled={disabled}
          className="bg-accent hover:bg-accent-light text-white rounded-full p-3 flex items-center justify-center transition-transform duration-200 ease-in-out transform hover:scale-110 disabled:bg-gray-400 disabled:transform-none"
        >
          <SendIcon className="w-6 h-6" />
        </button>
      ) : isRecording ? (
        <button
          onClick={handleVoiceSend}
          className="bg-red-500 hover:bg-red-600 text-white rounded-full p-3 transition-colors"
        >
          <StopIcon className="w-6 h-6" />
        </button>
      ) : (
        <button
          onClick={startRecording}
          disabled={disabled}
          className="text-gray-500 dark:text-dark-text-secondary hover:text-gray-700 dark:hover:text-dark-text disabled:opacity-50"
        >
          <MicIcon className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default ChatInput;
