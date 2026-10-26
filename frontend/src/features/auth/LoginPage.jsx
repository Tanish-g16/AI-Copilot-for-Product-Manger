import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import {
  Sparkles,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Lock,
  Mail,
  Server,
  ArrowLeft,
  Sun,
  Moon,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, enterDemoMode } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [backendError, setBackendError] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  // Client-side validation
  const validateForm = () => {
    const errors = {};
    const trimmedId = identifier.trim();

    if (!trimmedId) {
      errors.identifier = 'Please enter your email address or user ID.';
    } else if (trimmedId.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedId)) {
      errors.identifier = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBackendError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await login(identifier, password);
      setIsSuccess(true);
      toast.success(`Welcome back, ${result.user.name || 'Product Manager'}!`);
      setTimeout(() => {
        navigate('/app/ws_001/overview');
      }, 600);
    } catch (err) {
      setIsSubmitting(false);
      setBackendError({
        message: err.message,
        isBackendUnavailable: err.isBackendUnavailable || false,
        endpoint: err.endpoint || null,
      });
      toast.error(err.message);
    }
  };

  const handleLaunchDemo = () => {
    enterDemoMode();
    toast.info('Entered Interactive Demo Mode with mock workspace data.');
    navigate('/app/ws_001/overview');
  };

  return (
    <div className="min-h-screen bg-app text-text-main flex flex-col justify-between selection:bg-brand selection:text-white">
      {/* Top Header */}
      <header className="px-4 sm:px-8 py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-text-main tracking-tight group-hover:text-brand transition-colors">
              AI Product Manager
            </span>
            <span className="text-[10px] text-text-muted font-semibold tracking-wider uppercase">
              COPILOT
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-text-muted hover:text-text-main rounded-lg hover:bg-surface-elevated transition-colors border border-border-base cursor-pointer"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted hover:text-text-main transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Login Card Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-auto">
        <div className="max-w-md w-full bg-surface rounded-2xl border border-border-base p-6 sm:p-8 shadow-xl space-y-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-subtle text-brand text-xs font-semibold mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </div>
            <h1 className="text-2xl font-bold text-text-main tracking-tight">
              Sign In to Your Workspace
            </h1>
            <p className="text-xs text-text-muted leading-relaxed">
              Enter your credentials to access your connected FastAPI backend workspace.
            </p>
          </div>

          {/* Success State */}
          {isSuccess && (
            <div className="p-4 rounded-xl bg-success/15 border border-success/30 flex items-center gap-3 text-success text-xs font-semibold animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Authentication successful! Launching workspace...</span>
            </div>
          )}

          {/* Backend Error / Dependency Alert */}
          {backendError && (
            <div className="p-4 rounded-xl bg-error/10 border border-error/25 space-y-2 text-xs text-error animate-in fade-in">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-error" />
                <div className="space-y-1">
                  <p className="font-bold">Authentication Failed</p>
                  <p className="text-[11px] text-text-muted leading-relaxed">
                    {backendError.message}
                  </p>
                </div>
              </div>

              {backendError.isBackendUnavailable && (
                <div className="pt-2 border-t border-error/20 flex flex-col gap-2">
                  <p className="text-[11px] text-text-muted">
                    No credentials can be verified until the backend server is started. You can immediately evaluate the full UI in interactive demo mode:
                  </p>
                  <button
                    type="button"
                    onClick={handleLaunchDemo}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface font-semibold text-xs text-text-main hover:bg-surface-elevated border border-border-base transition-colors cursor-pointer"
                  >
                    <span>Launch Interactive Demo Mode (No Login Required)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email or User ID */}
            <div className="space-y-1.5">
              <label
                htmlFor="login-identifier"
                className="block text-xs font-semibold text-text-main"
              >
                Email or User ID <span className="text-error">*</span>
              </label>
              <div className="relative">
                <input
                  id="login-identifier"
                  type="text"
                  name="identifier"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (fieldErrors.identifier) {
                      setFieldErrors((prev) => ({ ...prev, identifier: null }));
                    }
                  }}
                  placeholder="alex.morgan@nexuscloud.io"
                  disabled={isSubmitting || isSuccess}
                  className={`w-full px-3.5 py-2.5 pl-10 text-xs rounded-xl bg-surface-elevated border transition-all text-text-main placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand ${
                    fieldErrors.identifier
                      ? 'border-error ring-1 ring-error'
                      : 'border-border-base hover:border-brand/40'
                  }`}
                />
                <Mail className="w-4 h-4 text-text-muted absolute left-3.5 top-3 pointer-events-none" />
              </div>
              {fieldErrors.identifier && (
                <p className="text-[11px] text-error flex items-center gap-1">
                  <span>{fieldErrors.identifier}</span>
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-text-main"
                >
                  Password <span className="text-error">*</span>
                </label>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: null }));
                    }
                  }}
                  placeholder="••••••••••••"
                  disabled={isSubmitting || isSuccess}
                  className={`w-full px-3.5 py-2.5 pl-10 pr-10 text-xs rounded-xl bg-surface-elevated border transition-all text-text-main placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand ${
                    fieldErrors.password
                      ? 'border-error ring-1 ring-error'
                      : 'border-border-base hover:border-brand/40'
                  }`}
                />
                <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-3 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1.5 text-text-muted hover:text-text-main absolute right-2.5 top-2 rounded-md hover:bg-surface transition-colors cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-[11px] text-error flex items-center gap-1">
                  <span>{fieldErrors.password}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying with FastAPI Backend...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Honest Backend Dependency Information Card */}
          <div className="p-3.5 rounded-xl bg-surface-elevated/70 border border-border-base text-xs text-text-muted space-y-2">
            <div className="flex items-center gap-2 text-text-main font-semibold">
              <Server className="w-3.5 h-3.5 text-brand" />
              <span>Backend Authentication Contract</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              This form dispatches authentication requests directly to your FastAPI backend endpoint at <code className="px-1 py-0.5 rounded bg-surface border border-border-base font-mono text-[10px]">POST /api/v1/auth/login</code>.
            </p>
          </div>

          {/* Separation: Sign In vs Launch Live Demo */}
          <div className="pt-3 border-t border-border-base text-center space-y-2">
            <p className="text-xs text-text-muted">
              Want to evaluate without entering credentials?
            </p>
            <button
              type="button"
              onClick={handleLaunchDemo}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-text-main bg-surface hover:bg-surface-elevated border border-border-base rounded-xl transition-colors cursor-pointer"
            >
              <span>Launch Live Demo (Explore Mock Workspace)</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand" />
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-4 text-center text-xs text-text-muted border-t border-border-base">
        <p>© 2026 AI Product Manager Copilot · Secure Authentication Gateway</p>
      </footer>
    </div>
  );
}

export default LoginPage;
