
import React, { useState, ChangeEvent } from 'react';
import { ProfileSettings } from '../../../types';

interface ProfileSettingsTabProps {
  settings: ProfileSettings;
  onFieldChange: (tab: 'profile', field: keyof ProfileSettings, value: any) => void;
  onSocialLinkChange: (platform: keyof ProfileSettings['socialLinks'], value: string) => void;
}

const UserCircleIconLarge: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
);


const ProfileSettingsTab: React.FC<ProfileSettingsTabProps> = ({ settings, onFieldChange, onSocialLinkChange }) => {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(settings.avatar || null);
  const MAX_AVATAR_SIZE_MB = 1;

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_AVATAR_SIZE_MB * 1024 * 1024) {
        alert(`Image size exceeds ${MAX_AVATAR_SIZE_MB}MB.`);
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setAvatarPreview(base64String);
        onFieldChange('profile', 'avatar', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const inputClass = "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary";
  const labelClass = "block text-sm font-medium text-slate-700";

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium leading-6 text-slate-900">Avatar & Name</h3>
      <div className="flex items-center space-x-6">
        <div className="shrink-0">
          {avatarPreview ? (
            <img className="h-20 w-20 rounded-full object-cover" src={avatarPreview} alt="Current avatar" />
          ) : (
            <UserCircleIconLarge className="h-20 w-20 text-slate-300" />
          )}
        </div>
        <label htmlFor="avatar-upload" className="block">
          <span className="sr-only">Choose profile photo</span>
          <input type="file" id="avatar-upload" onChange={handleAvatarChange} accept="image/png, image/jpeg" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"/>
          <p className="text-xs text-slate-500 mt-1">Max 1MB. JPG, PNG.</p>
        </label>
      </div>
      <div>
        <label htmlFor="displayName" className={labelClass}>Display Name</label>
        <input type="text" id="displayName" value={settings.displayName} onChange={(e) => onFieldChange('profile', 'displayName', e.target.value)} className={inputClass} placeholder="Your Name" />
      </div>

      <div className="border-t border-slate-200 pt-6 space-y-4">
        <h3 className="text-lg font-medium leading-6 text-slate-900">Contact & Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className={labelClass}>Email (Optional)</label>
            <input type="email" id="email" value={settings.email} onChange={(e) => onFieldChange('profile', 'email', e.target.value)} className={inputClass} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>Phone (Optional)</label>
            <input type="tel" id="phone" value={settings.phone} onChange={(e) => onFieldChange('profile', 'phone', e.target.value)} className={inputClass} placeholder="+1234567890" />
          </div>
          <div>
            <label htmlFor="dateOfBirth" className={labelClass}>Date of Birth (Optional)</label>
            <input type="date" id="dateOfBirth" value={settings.dateOfBirth} onChange={(e) => onFieldChange('profile', 'dateOfBirth', e.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="location" className={labelClass}>Location (Optional)</label>
            <input type="text" id="location" value={settings.location} onChange={(e) => onFieldChange('profile', 'location', e.target.value)} className={inputClass} placeholder="City, Country" />
          </div>
        </div>
        <div>
          <label htmlFor="bio" className={labelClass}>Short Bio / Motto (Optional)</label>
          <textarea id="bio" value={settings.bio} onChange={(e) => onFieldChange('profile', 'bio', e.target.value)} rows={3} className={inputClass + " resize-none"} placeholder="A short description..."></textarea>
        </div>
      </div>
      
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <h3 className="text-lg font-medium leading-6 text-slate-900">Notification Preference</h3>
        <div>
          <label htmlFor="notificationPreference" className={labelClass}>How you prefer to receive alerts (future use):</label>
          <select id="notificationPreference" value={settings.notificationPreference} onChange={(e) => onFieldChange('profile', 'notificationPreference', e.target.value)} className={inputClass}>
            <option value="none">None</option>
            <option value="app">In-App Notifications</option>
            <option value="email">Email (if provided)</option>
          </select>
        </div>
        <p className="text-xs text-slate-500">Account Created: (Loading... dynamic data not implemented)</p>
      </div>

      <div className="border-t border-slate-200 pt-6 space-y-4">
        <h3 className="text-lg font-medium leading-6 text-slate-900">Social Links (Placeholders - Not Saved)</h3>
         <p className="text-xs text-slate-500 italic">Functionality to save social links is not yet implemented.</p>
        <div>
            <label htmlFor="twitter" className={labelClass}>Twitter Handle (Optional)</label>
            <input type="text" id="twitter" value={settings.socialLinks.twitter} onChange={(e) => onSocialLinkChange('twitter', e.target.value)} className={inputClass} placeholder="your_twitter_handle" />
        </div>
        <div>
            <label htmlFor="linkedin" className={labelClass}>LinkedIn Profile URL (Optional)</label>
            <input type="url" id="linkedin" value={settings.socialLinks.linkedin} onChange={(e) => onSocialLinkChange('linkedin', e.target.value)} className={inputClass} placeholder="linkedin.com/in/yourprofile" />
        </div>
      </div>
    </div>
  );
};

export default ProfileSettingsTab;