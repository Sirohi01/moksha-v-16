'use client';
import { useState } from 'react';
import { Settings, Key, Database, Mail, CreditCard, Shield, Save, CheckCircle } from 'lucide-react';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  // General Settings State
  const [generalSettings, setGeneralSettings] = useState({
    organizationName: 'Moksha Seva',
    contactEmail: 'contact@mokshaseva.org',
    contactPhone: '1800-123-456',
    frontendUrl: 'http://localhost:3000',
  });

  // Payment Settings State
  const [paymentSettings, setPaymentSettings] = useState({
    razorpayKeyId: '',
    razorpayKeySecret: '',
    webhookSecret: '',
  });

  // Email Settings State
  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUsername: '',
    smtpPassword: '',
    fromEmail: 'noreply@mokshaseva.org',
  });

  // Database Settings State
  const [databaseSettings, setDatabaseSettings] = useState({
    mongodbUri: 'mongodb://localhost:27017/moksha-seva',
  });

  // Security Settings State
  const [securitySettings, setSecuritySettings] = useState({
    accessCode: '8087',
    jwtSecret: '',
    jwtExpiry: '30d',
  });

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  const handleSave = async (settingsType: string) => {
    setLoading(true);
    setSaved(false);

    try {
      // Simulate API call (you can implement actual backend endpoint later)
      await new Promise(resolve => setTimeout(resolve, 1000));

      let settingsData;
      switch (settingsType) {
        case 'general':
          settingsData = generalSettings;
          break;
        case 'payment':
          settingsData = paymentSettings;
          break;
        case 'email':
          settingsData = emailSettings;
          break;
        case 'database':
          settingsData = databaseSettings;
          break;
        case 'security':
          settingsData = securitySettings;
          break;
      }

      console.log(`Saving ${settingsType} settings:`, settingsData);
      
      // Show success message
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      
      alert(`${settingsType.charAt(0).toUpperCase() + settingsType.slice(1)} settings saved successfully!`);
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-stone-900 mb-2 flex items-center gap-3">
          <Settings className="w-8 h-8 text-stone-600" />
          Settings
        </h1>
        <p className="text-stone-600">Manage system configuration and preferences</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="border-b border-stone-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-saffron-600 border-b-2 border-saffron-600 bg-saffron-50'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">General Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    value={generalSettings.organizationName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, organizationName: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={generalSettings.contactEmail}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, contactEmail: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={generalSettings.contactPhone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, contactPhone: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Frontend URL
                  </label>
                  <input
                    type="url"
                    value={generalSettings.frontendUrl}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, frontendUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>
              </div>

              <button 
                onClick={() => handleSave('general')}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          )}

          {/* Payment Settings */}
          {activeTab === 'payment' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">Razorpay Configuration</h2>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Get your Razorpay credentials from{' '}
                  <a href="https://dashboard.razorpay.com/" target="_blank" rel="noopener noreferrer" className="underline">
                    Razorpay Dashboard
                  </a>
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Razorpay Key ID
                  </label>
                  <input
                    type="text"
                    value={paymentSettings.razorpayKeyId}
                    onChange={(e) => setPaymentSettings({ ...paymentSettings, razorpayKeyId: e.target.value })}
                    placeholder="rzp_test_xxxxxxxxxxxxx"
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Razorpay Key Secret
                  </label>
                  <input
                    type="password"
                    value={paymentSettings.razorpayKeySecret}
                    onChange={(e) => setPaymentSettings({ ...paymentSettings, razorpayKeySecret: e.target.value })}
                    placeholder="••••••••••••••••"
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Webhook Secret
                  </label>
                  <input
                    type="password"
                    value={paymentSettings.webhookSecret}
                    onChange={(e) => setPaymentSettings({ ...paymentSettings, webhookSecret: e.target.value })}
                    placeholder="••••••••••••••••"
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 font-mono text-sm"
                  />
                </div>
              </div>

              <button 
                onClick={() => handleSave('payment')}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Payment Settings
                  </>
                )}
              </button>
            </div>
          )}

          {/* Email Settings */}
          {activeTab === 'email' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">SMTP Configuration</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    SMTP Host
                  </label>
                  <input
                    type="text"
                    value={emailSettings.smtpHost}
                    onChange={(e) => setEmailSettings({ ...emailSettings, smtpHost: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    SMTP Port
                  </label>
                  <input
                    type="number"
                    value={emailSettings.smtpPort}
                    onChange={(e) => setEmailSettings({ ...emailSettings, smtpPort: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    SMTP Username
                  </label>
                  <input
                    type="email"
                    value={emailSettings.smtpUsername}
                    onChange={(e) => setEmailSettings({ ...emailSettings, smtpUsername: e.target.value })}
                    placeholder="your-email@gmail.com"
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    SMTP Password
                  </label>
                  <input
                    type="password"
                    value={emailSettings.smtpPassword}
                    onChange={(e) => setEmailSettings({ ...emailSettings, smtpPassword: e.target.value })}
                    placeholder="••••••••••••••••"
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    From Email
                  </label>
                  <input
                    type="email"
                    value={emailSettings.fromEmail}
                    onChange={(e) => setEmailSettings({ ...emailSettings, fromEmail: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  />
                </div>
              </div>

              <button 
                onClick={() => handleSave('email')}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Email Settings
                  </>
                )}
              </button>
            </div>
          )}

          {/* Database Settings */}
          {activeTab === 'database' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">Database Configuration</h2>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>Warning:</strong> Changing database settings requires server restart
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    MongoDB URI
                  </label>
                  <input
                    type="text"
                    value={databaseSettings.mongodbUri}
                    onChange={(e) => setDatabaseSettings({ ...databaseSettings, mongodbUri: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 font-mono text-sm"
                  />
                  <p className="text-xs text-stone-500 mt-1">
                    For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/moksha-seva
                  </p>
                </div>

                <div className="bg-stone-50 rounded-lg p-4">
                  <h3 className="font-semibold text-stone-900 mb-2">Database Status</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-stone-600">Connection:</span>
                      <span className="text-green-600 font-semibold">Connected</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-600">Database:</span>
                      <span className="text-stone-900 font-mono">moksha-seva</span>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => handleSave('database')}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Database Settings
                  </>
                )}
              </button>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">Security Configuration</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Admin Access Code
                  </label>
                  <input
                    type="text"
                    value={securitySettings.accessCode}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, accessCode: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 font-mono"
                  />
                  <p className="text-xs text-stone-500 mt-1">
                    This code is required to access the admin login page
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    JWT Secret
                  </label>
                  <input
                    type="password"
                    value={securitySettings.jwtSecret}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, jwtSecret: e.target.value })}
                    placeholder="••••••••••••••••"
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    JWT Expiry
                  </label>
                  <select 
                    value={securitySettings.jwtExpiry}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, jwtExpiry: e.target.value })}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  >
                    <option value="1d">1 Day</option>
                    <option value="7d">7 Days</option>
                    <option value="30d">30 Days</option>
                    <option value="90d">90 Days</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => handleSave('security')}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Security Settings
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
