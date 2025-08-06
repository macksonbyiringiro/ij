
import React, { useState } from 'react';
import { User } from '../types';
import { MenuIcon, SearchIcon, MoonIcon, SunIcon, UserIcon, SettingsIcon, LogoutIcon, UserPlusIcon } from './Icons';
import DropdownMenu from './DropdownMenu';

interface SidebarProps {
  users: User[];
  onSelectChat: (user: User) => void;
  toggleTheme: () => void;
  theme: string;
  currentUser: User;
  onProfileClick: () => void;
  onNewContactClick: () => void;
  onSettingsClick: () => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ users, onSelectChat, toggleTheme, theme, currentUser, onProfileClick, onNewContactClick, onSettingsClick, onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const DropdownContent = (
    <>
      <button onClick={onProfileClick} className="flex items-center w-full px-4 py-2 text-sm text-left text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors">
        <UserIcon className="w-5 h-5 mr-3" />
        Profile
      </button>
      <button onClick={onNewContactClick} className="flex items-center w-full px-4 py-2 text-sm text-left text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors">
        <UserPlusIcon className="w-5 h-5 mr-3" />
        New Contact
      </button>
      <button onClick={onSettingsClick} className="flex items-center w-full px-4 py-2 text-sm text-left text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors">
        <SettingsIcon className="w-5 h-5 mr-3" />
        Settings
      </button>
      <button onClick={toggleTheme} className="flex items-center w-full px-4 py-2 text-sm text-left text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors">
        {theme === 'light' ? <MoonIcon className="w-5 h-5 mr-3" /> : <SunIcon className="w-5 h-5 mr-3" />}
        Toggle Theme
      </button>
      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
      <button onClick={onLogout} className="flex items-center w-full px-4 py-2 text-sm text-left text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
        <LogoutIcon className="w-5 h-5 mr-3" />
        Log Out
      </button>
    </>
  );

  return (
    <div className="flex flex-col w-full md:w-2/5 lg:w-1/3 xl:w-1/4 h-full bg-light-bg-panel dark:bg-dark-bg-panel border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <header className="flex items-center justify-between p-3 h-16 bg-light-bg-panel-header dark:bg-dark-bg-panel-header">
        <button onClick={onProfileClick} aria-label="Open profile settings">
          <img
            src={currentUser.avatar}
            alt="My Avatar"
            className="w-10 h-10 rounded-full cursor-pointer object-cover"
          />
        </button>
        <div className="flex items-center space-x-1">
          <DropdownMenu trigger={
              <button className="p-2 rounded-full text-gray-500 dark:text-dark-text-secondary hover:bg-black/10 dark:hover:bg-white/10" aria-label="Menu">
                <MenuIcon className="w-6 h-6" />
              </button>
          }>
            {DropdownContent}
          </DropdownMenu>
        </div>
      </header>

      {/* Search */}
      <div className="p-2 bg-light-bg-panel dark:bg-dark-bg-panel">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="w-5 h-5 text-gray-400 dark:text-dark-text-secondary" />
          </div>
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-light-bg-panel-header dark:bg-dark-bg-panel-header text-sm focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto">
        {filteredUsers.map(user => (
          <div
            key={user.id}
            onClick={() => onSelectChat(user)}
            className="flex items-center p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header"
          >
            <div className="relative">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                {user.status === 'online' && (
                    <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-dark-bg-panel"></span>
                )}
            </div>
            <div className="ml-4 flex-1 border-b border-gray-200 dark:border-gray-700 pb-3">
              <div className="flex justify-between items-center">
                <h3 className="text-md font-semibold text-light-text dark:text-dark-text">{user.name}</h3>
                <p className="text-xs text-gray-500 dark:text-dark-text-secondary">
                  {user.lastSeen?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <p className="text-sm text-gray-500 dark:text-dark-text-secondary truncate">
                {user.id === 'gemini-ai' ? 'Ready to chat...' : 'Click to see placeholder chat'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
