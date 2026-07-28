import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { Settings as SettingsIcon, User, Building2, Shield, Moon, Sun } from 'lucide-react';

export const Settings: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'profile' | 'organization' | 'security' | 'preferences'>('profile');

  const nameParts = (user?.name || 'User Profile').split(' ');
  const [firstName, setFirstName] = useState(nameParts[0] || 'User');
  const [lastName, setLastName] = useState(nameParts.slice(1).join(' ') || '');
  const initials = (firstName[0] + (lastName[0] || '')).toUpperCase();

  const [avatarUrl, setAvatarUrl] = useState<string | null>(() => user?.avatarUrl || null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const avatarInputRef = React.useRef<HTMLInputElement>(null);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show instant local preview & update AuthContext
    const previewUrl = URL.createObjectURL(file);
    setAvatarUrl(previewUrl);
    updateUser({ avatarUrl: previewUrl });

    // Upload file to backend / Supabase storage
    setIsUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const token = localStorage.getItem('buildops_token');
      const response = await fetch('http://localhost:8000/api/v1/auth/avatar', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        const resData = await response.json();
        if (resData.avatar_url) {
          setAvatarUrl(resData.avatar_url);
          updateUser({ avatarUrl: resData.avatar_url });
        }
      }
    } catch {
      // Keep local preview if offline
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleSaveProfile = () => {
    updateUser({ name: `${firstName} ${lastName}`.trim() });
    alert('Profile updated successfully');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-brand" /> Enterprise Settings & Governance
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Manage user profile, enterprise workspace parameters, security protocols, and theme appearance.
        </p>
      </div>

      {/* Hidden Avatar Input */}
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        onChange={handleAvatarChange}
        className="hidden"
      />

      {/* Settings Navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'border-brand text-brand'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <User className="w-4 h-4" /> Personal Profile
        </button>

        <button
          onClick={() => setActiveTab('organization')}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'organization'
              ? 'border-brand text-brand'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" /> Organization Details
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'security'
              ? 'border-brand text-brand'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Shield className="w-4 h-4" /> Security & Auth
        </button>

        <button
          onClick={() => setActiveTab('preferences')}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'preferences'
              ? 'border-brand text-brand'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Moon className="w-4 h-4" /> Theme & Preferences
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'profile' && (
        <Card max-w-2xl>
          <CardHeader>
            <CardTitle>User Profile Settings</CardTitle>
            <CardDescription>Update your personal information and contact details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 py-2">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-slate-800 text-white font-bold text-xl flex items-center justify-center border-2 border-brand">
                  {initials}
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                isLoading={isUploadingAvatar}
                onClick={() => avatarInputRef.current?.click()}
              >
                Change Avatar
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <Input
                label="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <Input label="Corporate Email" defaultValue={user?.email || 'user@buildops.ai'} disabled helperText="Managed by SSO Administrator" />
            <Input label="Title / Role" defaultValue={user?.role || 'Project Director'} />
          </CardContent>
          <CardFooter>
            <Button variant="primary" onClick={handleSaveProfile}>Save Changes</Button>
          </CardFooter>
        </Card>
      )}

      {activeTab === 'organization' && (
        <Card>
          <CardHeader>
            <CardTitle>Enterprise Organization</CardTitle>
            <CardDescription>Organization profile, billing tier, and regional compliance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Company Name" defaultValue="BuildOps Infrastructure Global Inc." />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Enterprise License Key" defaultValue="LIC-2026-BUILDOPS-ENT-994" disabled />
              <Input label="Tax ID / EIN" defaultValue="XX-XXX9081" />
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="primary">Update Organization</Button>
          </CardFooter>
        </Card>
      )}

      {activeTab === 'security' && (
        <Card>
          <CardHeader>
            <CardTitle>Security & Password Policy</CardTitle>
            <CardDescription>Multi-Factor Authentication (MFA) and Session Governance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Current Password" type="password" />
            <Input label="New Password" type="password" />
            <Input label="Confirm New Password" type="password" />
          </CardContent>
          <CardFooter>
            <Button variant="primary">Update Password</Button>
          </CardFooter>
        </Card>
      )}

      {activeTab === 'preferences' && (
        <Card>
          <CardHeader>
            <CardTitle>Appearance & Regional Preferences</CardTitle>
            <CardDescription>Customize dark/light theme, currency, and date formats</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">
                Interface Color Theme
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 text-xs font-semibold transition-all ${
                    theme === 'light'
                      ? 'border-brand bg-brand/10 text-brand'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Sun className="w-4 h-4" /> Light Mode
                </button>

                <button
                  onClick={() => setTheme('dark')}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 text-xs font-semibold transition-all ${
                    theme === 'dark'
                      ? 'border-brand bg-brand/10 text-brand'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Moon className="w-4 h-4" /> Dark Mode
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
