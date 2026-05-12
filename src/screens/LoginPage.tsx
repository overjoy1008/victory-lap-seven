import React from 'react';
import { AuthLayout } from '../components/ui/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirebaseAuth } from '../lib/firebase/client';
import { Eye, EyeOff } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const readErrorMessage = async (response: Response, fallback: string) => {
    try {
      const data = await response.json();
      return data.message || fallback;
    } catch {
      return fallback;
    }
  };

  const getLoginErrorMessage = (err: unknown) => {
    const code = typeof err === 'object' && err && 'code' in err ? String(err.code) : '';

    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/user-not-found' ||
      code === 'auth/wrong-password'
    ) {
      return 'No account found with that login information.';
    }

    if (code === 'auth/too-many-requests') {
      return 'Too many attempts. Try again later.';
    }

    return err instanceof Error ? err.message : 'Failed to log in.';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/resolve-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, 'Could not verify login credentials.'));
      }

      const data = await response.json();
      const firebaseAuth = getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(firebaseAuth, data.email, password);

      if (!credential.user.emailVerified) {
        await signOut(firebaseAuth);
        throw new Error('Verify your email first.');
      }

      navigate('/dashboard');
    } catch (err) {
      setError(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="LOGIN" subtitle="SESSION_ACCESS">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
        <Input 
          label="ID / Email Address" 
          type="text" 
          placeholder="Enter ID or email" 
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required 
        />
        <Input 
          label="Password" 
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password" 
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
        {error && (
          <p className="font-mono text-[11px] leading-relaxed text-vls-red">{error}</p>
        )}
        
        <div>
          <Button className="w-full" size="md" disabled={loading}>
            {loading ? 'ACCESSING...' : 'START SESSION'}
          </Button>
        </div>

        <div className="text-center">
          <Link 
            to="/register" 
            className="font-mono text-xs text-vls-white hover:text-vls-red transition-colors group"
          >
            Need an account? <span className="underline underline-offset-4 decoration-vls-white group-hover:decoration-vls-red">Register</span>
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
