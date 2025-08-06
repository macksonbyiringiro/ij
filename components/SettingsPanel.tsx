
import React, { useState } from 'react';
import { ArrowLeftIcon, UserIcon, MoonIcon, SunIcon, BellIcon, ShieldCheckIcon, GlobeAltIcon, SettingsIcon, SparklesIcon, TrashIcon, ArrowRightIcon } from './Icons';

type SettingsView = 'main' | 'account' | 'appearance' | 'notifications' | 'privacy' | 'language' | 'general' | 'advanced';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  theme: string;
  toggleTheme: () => void;
  onShowProfile: () => void;
  onReset: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, theme, toggleTheme, onShowProfile, onReset }) => {
  const [view, setView] = useState<SettingsView>('main');

  const handleResetApp = () => {
    if (window.confirm('Are you sure you want to reset the app? All your data, including profile and contacts, will be permanently deleted.')) {
      onReset();
    }
  };
  
  const handleClearCache = () => {
    if (window.confirm('Are you sure you want to clear the cache? This will log you out and clear session data.')) {
        onReset();
    }
  };

  const renderHeader = (title: string) => (
    <header className="flex items-center p-3 h-16 bg-accent text-white shadow-md">
      <button 
        onClick={view === 'main' ? onClose : () => setView('main')} 
        className="mr-4 p-2 rounded-full hover:bg-black/20 transition-colors"
      >
        <ArrowLeftIcon className="w-6 h-6" />
      </button>
      <h2 className="text-lg font-semibold">{title}</h2>
    </header>
  );

  const renderMenuItem = (icon: React.ReactNode, title: string, onClick: () => void) => (
    <button onClick={onClick} className="flex items-center w-full p-4 hover:bg-gray-100 dark:hover:bg-dark-bg-panel-header transition-colors">
      <div className="text-gray-500 dark:text-dark-text-secondary mr-4">{icon}</div>
      <span className="flex-1 text-left text-light-text dark:text-dark-text">{title}</span>
      <ArrowRightIcon className="w-5 h-5 text-gray-400 dark:text-dark-text-secondary" />
    </button>
  );

  const renderToggleItem = ({ icon, title, description, isChecked, onToggle, disabled = false }: any) => (
    <div className={`flex items-center justify-between p-4 ${disabled ? 'opacity-50' : ''}`}>
        <div className="flex items-center">
            {icon && <div className="text-gray-500 dark:text-dark-text-secondary mr-4">{icon}</div>}
            <div>
                <p className="text-light-text dark:text-dark-text">{title}</p>
                {description && <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">{description}</p>}
            </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={isChecked} onChange={onToggle} className="sr-only peer" disabled={disabled} />
            <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-accent-light dark:peer-focus:ring-accent peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent"></div>
        </label>
    </div>
  );

  const renderMainView = () => (
    <>
      {renderHeader('Settings')}
      <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel py-2">
        {renderMenuItem(<UserIcon className="w-6 h-6" />, 'Account', () => onShowProfile())}
        {renderMenuItem(<SparklesIcon className="w-6 h-6" />, 'Appearance', () => setView('appearance'))}
        {renderMenuItem(<BellIcon className="w-6 h-6" />, 'Notifications', () => setView('notifications'))}
        {renderMenuItem(<ShieldCheckIcon className="w-6 h-6" />, 'Privacy & Security', () => setView('privacy'))}
        {renderMenuItem(<GlobeAltIcon className="w-6 h-6" />, 'Language & Region', () => setView('language'))}
        {renderMenuItem(<SettingsIcon className="w-6 h-6" />, 'General', () => setView('general'))}
        {renderMenuItem(<TrashIcon className="w-6 h-6" />, 'Advanced', () => setView('advanced'))}
      </div>
    </>
  );
  
  const renderAppearanceView = () => (
     <>
      {renderHeader('Appearance')}
      <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-4 space-y-4">
          <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
             {renderToggleItem({
                icon: theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />,
                title: 'Dark Mode',
                description: 'Reduce glare and improve night viewing.',
                isChecked: theme === 'dark',
                onToggle: toggleTheme,
             })}
          </div>
          <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4 opacity-50">
              <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">Font Size (Coming Soon)</label>
              <input type="range" min="80" max="120" defaultValue="100" className="w-full" disabled/>
          </div>
          <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4 opacity-50">
              <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">App Layout (Coming Soon)</label>
               <select className="w-full p-2 rounded-md bg-light-bg dark:bg-dark-bg-panel border border-gray-300 dark:border-gray-600" disabled>
                  <option>Spacious</option>
                  <option>Compact</option>
              </select>
          </div>
      </div>
    </>
  );

  const renderNotificationsView = () => (
      <>
        {renderHeader('Notifications')}
        <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-4 space-y-4">
           <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
                {renderToggleItem({ title: 'Push Notifications', isChecked: true, disabled: true})}
                <div className="border-t border-gray-200 dark:border-gray-700"></div>
                {renderToggleItem({ title: 'Email Notifications', isChecked: false, disabled: true})}
                <div className="border-t border-gray-200 dark:border-gray-700"></div>
                {renderToggleItem({ title: 'Sound & Vibration', isChecked: true, disabled: true})}
            </div>
            <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
                 {renderToggleItem({ title: 'Do Not Disturb', description: 'Silence all notifications', isChecked: false, disabled: true})}
            </div>
        </div>
      </>
  );
  
  const renderPrivacyView = () => (
     <>
        {renderHeader('Privacy & Security')}
         <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-4 space-y-4">
            <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4 opacity-50">
                <p className="text-light-text dark:text-dark-text">Two-Factor Authentication (2FA)</p>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Coming Soon: Add an extra layer of security.</p>
                <button className="mt-2 text-accent dark:text-accent-light font-semibold" disabled>Enable 2FA</button>
            </div>
             <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4 opacity-50">
                <p className="text-light-text dark:text-dark-text">App Permissions</p>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Manage camera, mic, and contacts access.</p>
                <button className="mt-2 text-accent dark:text-accent-light font-semibold" disabled>Manage in System Settings</button>
            </div>
        </div>
     </>
  );

  const renderLanguageView = () => (
     <>
        {renderHeader('Language & Region')}
        <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-4 space-y-4">
             <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4 opacity-50">
                <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">Language (Coming Soon)</label>
                <select className="w-full p-2 rounded-md bg-light-bg dark:bg-dark-bg-panel border border-gray-300 dark:border-gray-600" disabled>
                    <option>English</option>
                    <option>Kinyarwanda</option>
                    <option>Español</option>
                </select>
            </div>
            <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4 opacity-50">
                <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">Time Zone (Coming Soon)</label>
                <select className="w-full p-2 rounded-md bg-light-bg dark:bg-dark-bg-panel border border-gray-300 dark:border-gray-600" disabled>
                    <option>Automatic</option>
                    <option>(GMT-05:00) Eastern Time</option>
                </select>
            </div>
        </div>
     </>
  );

  const renderGeneralView = () => (
    <>
      {renderHeader('General')}
       <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-4 space-y-4">
           <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
               {renderToggleItem({ title: 'Auto-update', description: 'Keep the app up-to-date automatically', isChecked: true, disabled: true})}
               <div className="border-t border-gray-200 dark:border-gray-700"></div>
               {renderToggleItem({ title: 'Save Login Info', description: 'For faster sign-in next time', isChecked: true, disabled: true})}
           </div>
            <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4">
                 <a href="mailto:support@example.com?subject=Feedback for Gemini Chat" className="block text-accent dark:text-accent-light font-semibold">Send Feedback</a>
                 <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">Help us improve the app!</p>
            </div>
      </div>
    </>
  );

   const renderAdvancedView = () => (
    <>
      {renderHeader('Advanced')}
       <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-4 space-y-4">
            <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4">
                <button onClick={handleClearCache} className="w-full text-left text-blue-600 dark:text-blue-400 font-semibold">
                    Clear Cache
                </button>
                 <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">Clears session data and logs you out.</p>
            </div>
            <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm p-4">
                <button onClick={handleResetApp} className="w-full text-left text-red-600 dark:text-red-500 font-semibold">
                    Reset App Data
                </button>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">Warning: This will permanently delete all your data.</p>
            </div>
             <div className="bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
                {renderToggleItem({ title: 'Beta Features', description: 'Try new features before they are officially released', isChecked: false, disabled: true})}
            </div>
      </div>
    </>
  );


  const renderView = () => {
    switch (view) {
      case 'main': return renderMainView();
      case 'appearance': return renderAppearanceView();
      case 'notifications': return renderNotificationsView();
      case 'privacy': return renderPrivacyView();
      case 'language': return renderLanguageView();
      case 'general': return renderGeneralView();
      case 'advanced': return renderAdvancedView();
      default: return renderMainView();
    }
  };

  return (
    <div
      className={`absolute top-0 left-0 h-full w-full md:w-2/5 lg:w-1/3 xl:w-1/4 flex flex-col bg-light-bg dark:bg-dark-bg z-40 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {renderView()}
    </div>
  );
};

export default SettingsPanel;
