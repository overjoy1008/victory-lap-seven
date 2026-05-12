import React from 'react';
import { AuthLayout } from '../components/ui/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getFirebaseAuth } from '../lib/firebase/client';
import { Eye, EyeOff } from 'lucide-react';

const REGISTER_DRAFT_KEY = 'vls-register-draft';

type RegisterDraft = {
  fullName: string;
  handle: string;
  email: string;
  idChecked: boolean;
  idMessage: string;
  verificationSent: boolean;
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = React.useState('');
  const [handle, setHandle] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [idChecked, setIdChecked] = React.useState(false);
  const [idMessage, setIdMessage] = React.useState('');
  const [emailMessage, setEmailMessage] = React.useState('');
  const [emailVerified, setEmailVerified] = React.useState(false);
  const [verificationSent, setVerificationSent] = React.useState(false);
  const [showVerificationPopup, setShowVerificationPopup] = React.useState(false);
  const [status, setStatus] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState<'id' | 'email' | 'submit' | null>(null);

  const normalizedHandle = handle.trim().toLowerCase();
  const passwordLongEnough = password.length >= 6;
  const passwordsMatch = passwordLongEnough && password === confirmPassword;
  const canInitialize =
    Boolean(fullName.trim()) &&
    idChecked &&
    emailVerified &&
    passwordsMatch &&
    loading === null;

  const saveRegisterDraft = React.useCallback((draft?: Partial<RegisterDraft>) => {
    if (typeof window === 'undefined') {
      return;
    }

    const nextDraft: RegisterDraft = {
      fullName,
      handle,
      email,
      idChecked,
      idMessage,
      verificationSent,
      ...draft,
    };

    window.sessionStorage.setItem(REGISTER_DRAFT_KEY, JSON.stringify(nextDraft));
  }, [email, fullName, handle, idChecked, idMessage, verificationSent]);

  const refreshEmailVerification = React.useCallback(async () => {
    if (!email) {
      return false;
    }

    const response = await fetch('/api/auth/check-email-verification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    const verified = Boolean(data.verified);
    setEmailVerified(verified);

    if (verified) {
      setEmailMessage('Email verified.');
      setVerificationSent(true);
    }

    return verified;
  }, [email]);

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const savedDraft = window.sessionStorage.getItem(REGISTER_DRAFT_KEY);

    if (!savedDraft) {
      return;
    }

    try {
      const draft = JSON.parse(savedDraft) as Partial<RegisterDraft>;

      setFullName(draft.fullName || '');
      setHandle(draft.handle || '');
      setEmail(draft.email || '');
      setIdChecked(Boolean(draft.idChecked));
      setIdMessage(draft.idMessage || '');
      setVerificationSent(Boolean(draft.verificationSent));
    } catch {
      window.sessionStorage.removeItem(REGISTER_DRAFT_KEY);
    }
  }, []);

  React.useEffect(() => {
    if (!verificationSent || emailVerified) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      void refreshEmailVerification();
    }, 4000);

    const handleFocus = () => {
      void refreshEmailVerification();
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleFocus);
    };
  }, [emailVerified, refreshEmailVerification, verificationSent]);

  const readErrorMessage = async (response: Response, fallback: string) => {
    try {
      const data = await response.json();
      return data.message || fallback;
    } catch {
      return fallback;
    }
  };

  const handleCheckId = async (event?: React.MouseEvent<HTMLButtonElement>) => {
    event?.preventDefault();
    event?.stopPropagation();
    setError('');
    setStatus('');
    setIdMessage('');
    setIdChecked(false);
    setLoading('id');

    try {
      const response = await fetch('/api/auth/check-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle: normalizedHandle }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, 'Failed to check ID.'));
      }

      const data = await response.json();

      if (!data.available) {
        throw new Error('This ID is already taken.');
      }

      setIdChecked(true);
      setIdMessage(`${data.handle || normalizedHandle} is available.`);
      saveRegisterDraft({
        handle,
        idChecked: true,
        idMessage: `${data.handle || normalizedHandle} is available.`,
      });
    } catch (err) {
      setIdMessage(err instanceof Error ? err.message : 'Failed to check ID.');
    } finally {
      setLoading(null);
    }
  };

  const handleSendVerification = async (event?: React.MouseEvent<HTMLButtonElement>) => {
    event?.preventDefault();
    event?.stopPropagation();
    setError('');
    setStatus('');
    setEmailMessage('');
    setEmailVerified(false);
    setVerificationSent(false);
    setLoading('email');

    try {
      if (!email.trim()) {
        throw new Error('Enter your email address first.');
      }

      const response = await fetch('/api/auth/send-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, fullName }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, 'Failed to send verification email.'));
      }

      const data = await response.json();

      if (data.alreadyVerified) {
        setEmailVerified(true);
        setEmailMessage('Email already verified.');
        saveRegisterDraft({ email, verificationSent: true });
        return;
      }

      setVerificationSent(true);
      setEmailMessage('Verification email sent. Click CONFIRM EMAIL in your inbox.');
      saveRegisterDraft({ email, verificationSent: true });
      setShowVerificationPopup(true);
    } catch (err) {
      setEmailMessage(err instanceof Error ? err.message : 'Failed to send verification email.');
    } finally {
      setLoading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError('');
    setStatus('');
    setLoading('submit');

    try {
      if (!canInitialize) {
        throw new Error('Complete ID check, email verification, and password confirmation.');
      }

      if (!idChecked) {
        throw new Error('Check ID availability first.');
      }

      const verified = await refreshEmailVerification();
      if (!verified) {
        setEmailVerified(false);
        throw new Error('Verify your email first.');
      }

      const response = await fetch('/api/auth/register-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          handle: normalizedHandle,
          fullName,
        }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, 'Failed to create account.'));
      }

      await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(REGISTER_DRAFT_KEY);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create account.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <AuthLayout title="REGISTER" subtitle="IDENTITY_INIT">
      {showVerificationPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-vls-black/80 px-4">
          <div className="flex w-full max-w-sm flex-col gap-5 border border-vls-white/15 bg-vls-gray p-6 shadow-[0_0_40px_rgba(204,0,0,0.25)]">
            <div className="flex flex-col gap-3">
              <p className="heavy-header text-2xl tracking-tighter text-vls-white">VERIFY YOUR EMAIL</p>
              <p className="font-mono text-xs leading-relaxed text-vls-white/65">
                Verification email sent. Click CONFIRM EMAIL in your inbox, then return here. This page will switch to VERIFIED automatically.
              </p>
            </div>
            <Button type="button" size="sm" className="w-full" onClick={() => setShowVerificationPopup(false)}>
              CLOSE
            </Button>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" autoComplete="on">
        <Input
          label="Full Name"
          name="vls-display-name"
          type="text"
          autoComplete="section-vls-register name"
          placeholder="Enter your name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            saveRegisterDraft({ fullName: e.target.value });
          }}
          required
        />

        <div className="flex flex-col gap-2">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Input
                label="ID"
                name="vls-handle"
                type="text"
                autoComplete="section-vls-register username"
                placeholder="Choose a unique ID"
                value={handle}
                onChange={(e) => {
                  setHandle(e.target.value);
                  setIdChecked(false);
                  setIdMessage('');
                  saveRegisterDraft({
                    handle: e.target.value,
                    idChecked: false,
                    idMessage: '',
                  });
                }}
                required
              />
            </div>
            <Button type="button" size="sm" variant="outline" className="h-[38px] px-3 whitespace-nowrap" onClick={handleCheckId} disabled={loading !== null || idChecked || !normalizedHandle}>
              {loading === 'id' ? 'CHECKING...' : idChecked ? 'CHECKED' : 'CHECK'}
            </Button>
          </div>
          {idMessage && (
            <p className={idChecked ? "font-mono text-[11px] text-vls-white/60" : "font-mono text-[11px] text-vls-red"}>
              {idMessage}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="section-vls-register email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setVerificationSent(false);
                  setEmailVerified(false);
                  setEmailMessage('');
                  saveRegisterDraft({
                    email: e.target.value,
                    verificationSent: false,
                  });
                }}
                required
              />
            </div>
            <Button type="button" size="sm" variant="outline" className="h-[38px] px-3 whitespace-nowrap" onClick={handleSendVerification} disabled={loading !== null || emailVerified || !email}>
              {loading === 'email' ? 'SENDING...' : emailVerified ? 'VERIFIED' : verificationSent ? 'VERIFYING...' : 'VERIFY'}
            </Button>
          </div>
          {emailMessage && (
            <p className={emailVerified ? "font-mono text-[11px] text-vls-white/60" : "font-mono text-[11px] text-vls-white/45"}>
              {emailMessage}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Input
            label="Password"
            name="new-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="section-vls-register new-password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            rightElement={
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-vls-white/45 transition-colors hover:text-vls-red"
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
          />
          {password && (
            <p className={passwordLongEnough ? "font-mono text-[11px] text-vls-white/60" : "font-mono text-[11px] text-vls-red"}>
              {passwordLongEnough ? 'Password length confirmed.' : 'Password must be at least 6 characters.'}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Input
            label="Check Password"
            name="confirm-new-password"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="section-vls-register new-password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            rightElement={
              <button
                type="button"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                className="text-vls-white/45 transition-colors hover:text-vls-red"
                onClick={() => setShowConfirmPassword((current) => !current)}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
          />
          {confirmPassword && (
            <p className={passwordsMatch ? "font-mono text-[11px] text-vls-white/60" : "font-mono text-[11px] text-vls-red"}>
              {passwordsMatch ? 'Passwords match.' : 'Both password fields must match.'}
            </p>
          )}
        </div>
        {(status || error) && (
          <div className="font-mono text-[11px] leading-relaxed">
            {status && <p className="text-vls-white/60">{status}</p>}
            {error && <p className="text-vls-red">{error}</p>}
          </div>
        )}
        
        <div>
          <Button className="w-full" size="md" disabled={!canInitialize}>
            {loading === 'submit' ? 'INITIALIZING...' : 'INITIALIZE LAP'}
          </Button>
        </div>

        <div className="text-center">
          <Link 
            to="/login" 
            className="font-mono text-xs text-vls-white hover:text-vls-red transition-colors group"
          >
            Already have an account? <span className="underline underline-offset-4 decoration-vls-white group-hover:decoration-vls-red">Log in</span>
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
