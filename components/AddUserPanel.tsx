
import React, { useState } from 'react';
import { User } from '../types';
import { ArrowLeftIcon, UserIcon, MailIcon, CallIcon, TagIcon } from './Icons';

interface AddUserPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUser: (userData: Omit<User, 'id' | 'avatar' | 'status' | 'lastSeen' | 'about'>) => void;
}

const AddUserPanel: React.FC<AddUserPanelProps> = ({ isOpen, onClose, onAddUser }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'admin' | 'user'>('user');

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setRole('user');
  };

  const handleAdd = () => {
    if (!name.trim() || !email.trim()) {
      alert('Full Name and Email Address are required.');
      return;
    }
    onAddUser({ name: name.trim(), email: email.trim(), phone: phone.trim(), role });
    handleClose(); // Close and reset the form after successful submission
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <div
      className={`absolute top-0 left-0 h-full w-full md:w-2/5 lg:w-1/3 xl:w-1/4 flex flex-col bg-light-bg dark:bg-dark-bg z-30 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Header */}
      <header className="flex items-center p-3 h-16 bg-accent text-white shadow-md">
        <button onClick={handleClose} className="mr-4 p-2 rounded-full hover:bg-black/20 transition-colors">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-semibold">Add New Contact</h2>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-6 space-y-4">
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary pb-2">
          Add a new contact to your chat list. Full Name and Email are required.
        </p>

        {/* Form Fields */}
        <div className="space-y-6">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white dark:bg-dark-bg-panel-header text-light-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
            </div>
            
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MailIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white dark:bg-dark-bg-panel-header text-light-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CallIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white dark:bg-dark-bg-panel-header text-light-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <TagIcon className="w-5 h-5 text-gray-400" />
                </div>
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'admin' | 'user')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white dark:bg-dark-bg-panel-header text-light-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-accent appearance-none"
                >
                    <option value="user">Regular User</option>
                    <option value="admin">Admin</option>
                </select>
                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
        </div>
      </div>

       {/* Footer with Action Button */}
      <div className="p-4 bg-light-bg-panel dark:bg-dark-bg-panel-header">
        <button
          onClick={handleAdd}
          className="w-full bg-accent hover:bg-accent-light text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          Add Contact
        </button>
      </div>
    </div>
  );
};

export default AddUserPanel;
