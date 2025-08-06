import React, { useState, useEffect, useRef } from 'react';
import { Chat, Message } from '../types';
import { sendMessageToGeminiStream, sendMultiModalMessageToGemini } from '../services/geminiService';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { MoreVertIcon, SearchIcon, VideoCallIcon, CallIcon, UserIcon, TrashIcon, ArrowLeftIcon } from './Icons';
import { GEMINI_USER } from '../constants';
import DropdownMenu from './DropdownMenu';

interface ChatViewProps {
  chat: Chat;
}

const ChatView: React.FC<ChatViewProps> = ({ chat: initialChat }) => {
  const [messages, setMessages] = useState<Message[]>(initialChat.messages);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isGeminiChat = initialChat.user.id === GEMINI_USER.id;
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [chatSearchTerm, setChatSearchTerm] = useState("");

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  useEffect(() => {
    setMessages(initialChat.messages);
    setIsSearchOpen(false); // Reset search when chat changes
    setChatSearchTerm("");
  }, [initialChat]);

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear all messages in this chat? This action cannot be undone.')) {
        setMessages([]);
    }
  };

  const handleCall = (callType: 'video' | 'audio') => {
    alert(`The ${callType} call feature is for demonstration purposes and is not functional.`);
  };

  const handleSendMessage = async (text: string, file?: File) => {
    if ((!text && !file) || !isGeminiChat) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      timestamp: new Date(),
      status: 'sending',
      ...(file
        ? {
            type: 'image',
            text: text,
            imageUrl: URL.createObjectURL(file),
          }
        : { type: 'text', text: text }),
    };
    setMessages(prev => [...prev, userMessage]);

    setIsTyping(true);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64String = (reader.result as string).split(',')[1];
          const responseText = await sendMultiModalMessageToGemini(text, base64String, file.type);
          
          const aiMessage: Message = {
            id: Date.now().toString() + '-ai',
            sender: GEMINI_USER.id,
            text: responseText,
            timestamp: new Date(),
            type: 'text',
          };
          setMessages(prev => [...prev.map(m => m.id === userMessage.id ? {...m, status: 'sent' as 'sent'} : m), aiMessage]);
        } catch (error) {
            const errorMessage: Message = {
                id: Date.now().toString() + '-error',
                sender: GEMINI_USER.id,
                text: "Sorry, I couldn't get a response for the image. Please try again.",
                timestamp: new Date(),
                type: 'text',
            };
            setMessages(prev => [...prev.map(m => m.id === userMessage.id ? {...m, status: 'sent' as 'sent'} : m), errorMessage]);
        } finally {
            setIsTyping(false);
        }
      };
      reader.onerror = () => {
          setIsTyping(false);
          const errorMessage: Message = {
            id: Date.now().toString() + '-error',
            sender: GEMINI_USER.id,
            text: "Error reading the uploaded file.",
            timestamp: new Date(),
            type: 'text',
          };
          setMessages(prev => [...prev.map(m => m.id === userMessage.id ? {...m, status: 'sent' as 'sent'} : m), errorMessage]);
      };
      reader.readAsDataURL(file);
    } else {
      try {
        const stream = await sendMessageToGeminiStream(initialChat.user.id, text);
        
        let aiResponseText = '';
        const aiMessageId = Date.now().toString() + '-ai-stream';

        const aiMessagePlaceholder: Message = {
          id: aiMessageId,
          text: '',
          sender: GEMINI_USER.id,
          timestamp: new Date(),
          type: 'text',
        };
        setMessages(prev => [...prev.map(m => m.id === userMessage.id ? {...m, status: 'sent' as 'sent'} : m), aiMessagePlaceholder]);
        
        for await (const chunk of stream) {
          aiResponseText += chunk.text;
          setMessages(prev =>
            prev.map(m =>
              m.id === aiMessageId ? { ...m, text: aiResponseText } : m
            )
          );
        }
      } catch (error) {
        const errorMessage: Message = {
          id: Date.now().toString() + '-error',
          sender: GEMINI_USER.id,
          text: "Sorry, I couldn't connect to the AI. Please try again later.",
          timestamp: new Date(),
          type: 'text',
        };
        setMessages(prev => [...prev.map(m => m.id === userMessage.id ? { ...m, status: 'sent' as 'sent'} : m), errorMessage]);
      } finally {
        setIsTyping(false);
        setMessages(prev => prev.map(m => m.id === userMessage.id && m.status === 'sending' ? { ...m, status: 'sent' as 'sent' } : m));
      }
    }
  };

  const handleSendVoiceMessage = (audioUrl: string) => {
    if (!isGeminiChat) return;
    const voiceMessage: Message = {
        id: Date.now().toString(),
        sender: 'user',
        text: '',
        timestamp: new Date(),
        type: 'voice',
        audioUrl: audioUrl,
        status: 'sent',
    };
    setMessages(prev => [...prev, voiceMessage]);

    // Dummy AI response for voice message
    setTimeout(() => {
        const aiResponse: Message = {
            id: Date.now().toString() + '-ai',
            sender: GEMINI_USER.id,
            text: "I received your voice message! Since I'm a text-based AI right now, I can't process the audio, but thank you for sending it! 😊",
            timestamp: new Date(),
            type: 'text'
        };
        setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const filteredMessages = messages.filter(msg => 
    msg.text?.toLowerCase().includes(chatSearchTerm.toLowerCase())
  );
  
  const dropdownContent = (
    <>
        <button className="flex items-center w-full px-4 py-2 text-sm text-left text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors opacity-50 cursor-not-allowed" disabled>
            <UserIcon className="w-5 h-5 mr-3" />
            Contact info
        </button>
        <button onClick={() => setIsSearchOpen(true)} className="flex items-center w-full px-4 py-2 text-sm text-left text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors">
            <SearchIcon className="w-5 h-5 mr-3" />
            Search
        </button>
        {isGeminiChat && (
          <>
            <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
            <button onClick={handleClearChat} className="flex items-center w-full px-4 py-2 text-sm text-left text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                <TrashIcon className="w-5 h-5 mr-3" />
                Clear chat
            </button>
          </>
        )}
    </>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between p-3 h-16 bg-light-bg-panel-header dark:bg-dark-bg-panel-header border-b border-gray-200 dark:border-gray-700 z-10">
        {isSearchOpen ? (
            <div className="flex items-center w-full">
                <button onClick={() => { setIsSearchOpen(false); setChatSearchTerm(''); }} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Close search">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-600 dark:text-dark-text-secondary" />
                </button>
                <input
                    type="text"
                    placeholder="Search messages..."
                    value={chatSearchTerm}
                    onChange={(e) => setChatSearchTerm(e.target.value)}
                    className="w-full ml-2 bg-transparent focus:outline-none text-light-text dark:text-dark-text"
                    autoFocus
                />
            </div>
        ) : (
            <>
            <div className="flex items-center overflow-hidden">
              <img
                src={initialChat.user.avatar}
                alt={initialChat.user.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="ml-3 truncate">
                <h2 className="text-md font-semibold truncate">{initialChat.user.name}</h2>
                <p className="text-xs text-accent dark:text-accent">
                  {isTyping ? 'typing...' : (initialChat.user.status === 'online' ? 'online' : `last seen ${initialChat.user.lastSeen?.toLocaleDateString()}`)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-gray-500 dark:text-dark-text-secondary flex-shrink-0">
                <button onClick={() => handleCall('video')} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Start video call"><VideoCallIcon className="w-6 h-6"/></button>
                <button onClick={() => handleCall('audio')} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Start audio call"><CallIcon className="w-5 h-5"/></button>
                <DropdownMenu trigger={
                    <button className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="More options"><MoreVertIcon className="w-6 h-6" /></button>
                }>
                    {dropdownContent}
                </DropdownMenu>
            </div>
            </>
        )}
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredMessages.map(msg => (
          <ChatMessage key={msg.id} message={msg} highlight={chatSearchTerm} />
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-light-chat-bubble-ai dark:bg-dark-chat-bubble-ai rounded-lg p-3 max-w-lg">
                <div className="flex items-center justify-center space-x-1">
                    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput onSendMessage={handleSendMessage} onSendVoiceMessage={handleSendVoiceMessage} disabled={!isGeminiChat}/>
    </div>
  );
};

export default ChatView;