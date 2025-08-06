
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import ProfilePanel from './components/ProfilePanel';
import AddUserPanel from './components/AddUserPanel';
import SettingsPanel from './components/SettingsPanel';
import { User, Chat } from './types';
import { DUMMY_USERS, GEMINI_USER, CURRENT_USER } from './constants';

const App: React.FC = () => {
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  
  const [users, setUsers] = useState<User[]>(() => {
    try {
        const savedUsers = localStorage.getItem('chatUsers');
        if (savedUsers) {
            const parsedUsers = JSON.parse(savedUsers) as User[];
            return parsedUsers.map(user => ({
                ...user,
                lastSeen: user.lastSeen ? new Date(user.lastSeen) : undefined
            }));
        }
        return DUMMY_USERS;
    } catch (error) {
        console.error("Failed to parse users from localStorage", error);
        return DUMMY_USERS;
    }
  });
  
  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
        const savedUser = localStorage.getItem('currentUserProfile');
        if (savedUser) {
            const parsedUser = JSON.parse(savedUser) as User;
            return {
                ...parsedUser,
                lastSeen: parsedUser.lastSeen ? new Date(parsedUser.lastSeen) : undefined
            };
        }
        return CURRENT_USER;
    } catch (error) {
        console.error("Failed to parse user profile from localStorage", error);
        return CURRENT_USER;
    }
  });

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAddUserPanelOpen, setIsAddUserPanelOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    localStorage.setItem('currentUserProfile', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('chatUsers', JSON.stringify(users));
  }, [users]);

  const handleSelectChat = (user: User) => {
    if (user.id === GEMINI_USER.id) {
      setActiveChat({
        user: user,
        messages: [],
      });
    } else {
       setActiveChat({
        user: user,
        messages: [{
            id: '1',
            text: `This is a placeholder chat with ${user.name}. Only chats with Gemini are interactive.`,
            sender: user.id,
            timestamp: new Date(),
            type: 'text'
        }],
      });
    }
  };

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleUpdateProfile = (updatedData: Partial<User>) => {
    setCurrentUser(prevUser => ({...prevUser, ...updatedData}));
  };

  const handleAddNewUser = (newUserData: Omit<User, 'id' | 'avatar' | 'status' | 'lastSeen' | 'about'>) => {
    const newUser: User = {
        ...newUserData,
        id: `user-${Date.now()}`,
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
        status: 'offline',
        lastSeen: new Date(),
        about: 'Newly added contact.'
    };
    setUsers(prevUsers => [...prevUsers, newUser]);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out? This will clear all your data.")) {
        localStorage.clear();
        window.location.reload();
    }
  };

  const handleReset = () => {
      localStorage.clear();
      window.location.reload();
  };

  useEffect(() => {
    handleSelectChat(GEMINI_USER);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex h-screen antialiased text-light-text dark:text-dark-text bg-light-bg dark:bg-dark-bg-chat font-sans">
        <div className="w-full h-full flex overflow-hidden relative">
            <ProfilePanel 
                isOpen={isProfileOpen} 
                onClose={() => setIsProfileOpen(false)} 
                user={currentUser}
                onUpdateProfile={handleUpdateProfile}
            />
            <AddUserPanel
                isOpen={isAddUserPanelOpen}
                onClose={() => setIsAddUserPanelOpen(false)}
                onAddUser={handleAddNewUser}
            />
            <SettingsPanel
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                theme={theme}
                toggleTheme={toggleTheme}
                onShowProfile={() => {
                  setIsSettingsOpen(false);
                  setIsProfileOpen(true);
                }}
                onReset={handleReset}
            />
            <Sidebar 
                users={[GEMINI_USER, ...users]} 
                onSelectChat={handleSelectChat} 
                toggleTheme={toggleTheme} 
                theme={theme}
                currentUser={currentUser}
                onProfileClick={() => setIsProfileOpen(true)}
                onNewContactClick={() => setIsAddUserPanelOpen(true)}
                onSettingsClick={() => setIsSettingsOpen(true)}
                onLogout={handleLogout}
            />
            <div className="flex-1 flex flex-col bg-light-bg-chat dark:bg-dark-bg-chat">
                {activeChat ? (
                    <ChatView key={activeChat.user.id} chat={activeChat} />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 mb-4 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <h2 className="text-xl font-medium">Welcome to Gemini Chat</h2>
                        <p className="max-w-md mt-2">Select a chat to start messaging. Your conversation with Gemini AI is powered by Google's latest models.</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default App;
