'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Lock, Mail, Key, Eye, EyeOff, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
    accessCode: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminData', JSON.stringify(data.admin));
        router.push('/admin/dashboard');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-orange-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-saffron-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-saffron-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-8 relative z-10">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col justify-center text-white space-y-8 p-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <Image
                  src="/logo.png"
                  alt="Moksha Seva"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className="text-4xl font-black uppercase tracking-tight">Moksha Seva</h1>
                <p className="text-stone-400 text-sm uppercase tracking-widest">Liberation Through Service</p>
              </div>
            </div>

            <div className="h-1 w-20 bg-gradient-to-r from-saffron-500 to-orange-500 rounded-full"></div>

            <h2 className="text-3xl font-bold leading-tight">
              Admin Portal
              <br />
              <span className="text-saffron-400">Secure Access</span>
            </h2>

            <p className="text-stone-300 text-lg leading-relaxed">
              Manage operations, track cases, and oversee the mission to provide dignified cremation services across India.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {[
              'Real-time Dashboard Analytics',
              'Case Management System',
              'Volunteer Coordination',
              'Donation Tracking',
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3 text-stone-300">
                <CheckCircle2 className="w-5 h-5 text-saffron-400 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-8">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <Image
                  src="/logo.png"
                  alt="Moksha Seva"
                  fill
                  className="object-contain"
                />
              </div>
              <h1 className="text-2xl font-black text-white uppercase">Moksha Seva</h1>
              <p className="text-stone-400 text-sm">Admin Portal</p>
            </div>

            {/* Login Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-saffron-500 to-orange-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Welcome Back</h3>
                    <p className="text-stone-400 text-sm">Sign in to continue</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400 group-focus-within:text-saffron-400 transition-colors" />
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-stone-400 focus:bg-white/20 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-400/50 transition-all outline-none"
                      placeholder="admin@mokshaseva.org"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400 group-focus-within:text-saffron-400 transition-colors" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="w-full pl-12 pr-12 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-stone-400 focus:bg-white/20 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-400/50 transition-all outline-none"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Access Code */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Access Code
                  </label>
                  <div className="relative group">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400 group-focus-within:text-saffron-400 transition-colors" />
                    <input
                      type="text"
                      required
                      value={form.accessCode}
                      onChange={(e) => setForm({ ...form, accessCode: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-stone-400 focus:bg-white/20 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-400/50 transition-all outline-none"
                      placeholder="Enter 4-digit code"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-saffron-500 to-orange-500 text-white py-4 rounded-xl font-bold hover:from-saffron-600 hover:to-orange-600 transition-all shadow-lg shadow-saffron-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group mt-6"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <span>Access Dashboard</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-saffron-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      This portal is protected by enterprise-grade security. All access attempts are logged and monitored.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <p className="text-center text-stone-400 text-sm mt-6">
              Moksha Seva © 2026 - Secure Admin Access
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
