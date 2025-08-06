import React, { useState, useRef, ChangeEvent, useEffect } from 'react';
import { User } from '../types';
import { ArrowLeftIcon, PencilIcon, CheckIcon, CameraIcon, MailIcon, CallIcon, UserIcon } from './Icons';

interface ProfilePanelProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onUpdateProfile: (updatedData: Partial<User>) => void;
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({ isOpen, onClose, user, onUpdateProfile }) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(user.name);
  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [about, setAbout] = useState(user.about || '');
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [email, setEmail] = useState(user.email || '');
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phone, setPhone] = useState(user.phone || '');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateProfile({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const createSaveHandler = (field: keyof User, value: string, setEditing: (isEditing: boolean) => void) => {
    return () => {
      if (typeof value === 'string' && value.trim()) {
        onUpdateProfile({ [field]: value.trim() });
      } else {
        onUpdateProfile({ [field]: value });
      }
      setEditing(false);
    };
  };
  
  // Reset local state when user prop changes from parent
  useEffect(() => {
    setName(user.name);
    setAbout(user.about || '');
    setEmail(user.email || '');
    setPhone(user.phone || '');
  }, [user]);

  const EditableField = ({ label, value, onValueChange, isEditing, onIsEditingChange, onSave, icon: Icon, inputType = 'text' }: any) => (
    <div className="p-4 bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
      <label className="text-sm text-accent dark:text-accent-light flex items-center">
        <Icon className="w-4 h-4 mr-2" /> {label}
      </label>
      <div className="flex items-center justify-between mt-2">
        {isEditing ? (
          <input
            type={inputType}
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSave()}
            className="bg-transparent text-lg flex-1 focus:outline-none text-light-text dark:text-dark-text"
            autoFocus
          />
        ) : (
          <p className="text-lg text-light-text dark:text-dark-text truncate">{value || 'Not set'}</p>
        )}
        <button 
          onClick={isEditing ? onSave : () => onIsEditingChange(true)} 
          className="text-gray-500 dark:text-dark-text-secondary hover:text-accent dark:hover:text-accent-light p-2 rounded-full"
          aria-label={isEditing ? `Save ${label}` : `Edit ${label}`}
        >
          {isEditing ? <CheckIcon className="w-6 h-6" /> : <PencilIcon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );

  return (
    <div
      className={`absolute top-0 left-0 h-full w-full md:w-2/5 lg:w-1/3 xl:w-1/4 flex flex-col bg-light-bg dark:bg-dark-bg z-20 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Header */}
      <header className="flex items-center p-3 h-16 bg-accent text-white shadow-md">
        <button onClick={onClose} className="mr-4 p-2 rounded-full hover:bg-black/20 transition-colors">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-semibold">Profile</h2>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-light-bg-panel dark:bg-dark-bg-panel p-6 space-y-6">
        {/* Avatar */}
        <div className="flex justify-center py-4">
          <div className="relative group">
            <img src={user.avatar} alt="Profile" className="w-48 h-48 rounded-full object-cover shadow-lg" />
            <div 
                className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
                role="button"
                aria-label="Change profile photo"
            >
              <CameraIcon className="w-8 h-8 text-white" />
              <span className="text-white text-sm mt-1 font-medium">CHANGE<br/>PHOTO</span>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
          </div>
        </div>
        
        <EditableField 
            label="Your Name" 
            value={name} 
            isEditing={isEditingName} 
            onIsEditingChange={setIsEditingName}
            onValueChange={setName}
            onSave={createSaveHandler('name', name, setIsEditingName)}
            icon={UserIcon}
        />
        
        <EditableField 
            label="Email" 
            value={email} 
            isEditing={isEditingEmail} 
            onIsEditingChange={setIsEditingEmail}
            onValueChange={setEmail}
            onSave={createSaveHandler('email', email, setIsEditingEmail)}
            icon={MailIcon}
            inputType="email"
        />

        <EditableField 
            label="Phone" 
            value={phone} 
            isEditing={isEditingPhone} 
            onIsEditingChange={setIsEditingPhone}
            onValueChange={setPhone}
            onSave={createSaveHandler('phone', phone, setIsEditingPhone)}
            icon={CallIcon}
            inputType="tel"
        />

        {/* About Section */}
        <div className="p-4 bg-white dark:bg-dark-bg-panel-header rounded-lg shadow-sm">
          <label className="text-sm text-accent dark:text-accent-light">About</label>
           <div className="flex items-center justify-between mt-2">
            {isEditingAbout ? (
              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="bg-transparent text-lg flex-1 focus:outline-none text-light-text dark:text-dark-text resize-none"
                rows={3}
                autoFocus
              />
            ) : (
              <p className="text-lg text-light-text dark:text-dark-text whitespace-pre-wrap">{user.about || 'Not set'}</p>
            )}
            <button 
                onClick={isEditingAbout ? createSaveHandler('about', about, setIsEditingAbout) : () => setIsEditingAbout(true)} 
                className="text-gray-500 dark:text-dark-text-secondary hover:text-accent dark:hover:text-accent-light p-2 rounded-full"
                aria-label={isEditingAbout ? 'Save about' : 'Edit about'}
            >
                {isEditingAbout ? <CheckIcon className="w-6 h-6" /> : <PencilIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;