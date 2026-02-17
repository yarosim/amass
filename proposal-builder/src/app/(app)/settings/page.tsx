'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { User, Building2, Bell, Shield } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and preferences.</p>
      </div>

      {/* Profile */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label">Display Name</label>
            <input
              type="text"
              defaultValue={user?.displayName || ''}
              className="input"
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" value={user?.email || ''} disabled className="input opacity-60 cursor-not-allowed" />
            <p className="text-xs text-gray-500 mt-1">Email is managed by your OAuth provider</p>
          </div>
          <button type="submit" className="btn-primary">
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Company */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Building2 className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Company Branding</h2>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label">Company Name</label>
            <input type="text" placeholder="Your Company Name" className="input" />
          </div>
          <div>
            <label className="label">Industry</label>
            <select className="input">
              <option>Technology</option>
              <option>Marketing & Advertising</option>
              <option>Consulting</option>
              <option>Design & Creative</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="label">Services Description</label>
            <textarea
              rows={3}
              placeholder="Brief description of your services..."
              className="input resize-none"
            />
          </div>
          <button type="submit" className="btn-primary">Save Branding</button>
        </form>
      </div>

      {/* Notifications */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
        </div>
        <div className="space-y-3">
          {['Email when proposal is viewed', 'Weekly activity digest', 'Product updates', 'Billing reminders'].map(label => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-gray-700">{label}</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Security</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Your account is secured with OAuth authentication ({user?.providerData?.[0]?.providerId}).
          Two-factor authentication is handled by your provider.
        </p>
        <button
          onClick={async () => {
            await fetch('/api/auth/session', { method: 'DELETE' });
            window.location.href = '/login';
          }}
          className="text-red-600 hover:text-red-700 text-sm font-medium underline"
        >
          Sign out of all devices
        </button>
      </div>
    </div>
  );
}
