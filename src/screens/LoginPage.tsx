import React from 'react';
import { AuthLayout } from '../components/ui/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirebaseAuth } from '../lib/firebase/client';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = React.useState('');
  const [password, setPassword] = React.useState('');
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
        throw new Error(await readErrorMessage(response, '로그인 정보를 확인하지 못했습니다.'));
      }

      const data = await response.json();
      const firebaseAuth = getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(firebaseAuth, data.email, password);

      if (!credential.user.emailVerified) {
        await signOut(firebaseAuth);
        throw new Error('이메일 인증을 먼저 완료해주세요.');
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="LOGIN" subtitle="SESSION_ACCESS">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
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
          type="password" 
          placeholder="Enter your password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        {error && (
          <p className="font-kr text-[11px] leading-relaxed text-vls-red">{error}</p>
        )}
        
        <div className="pt-1 sm:pt-2">
          <Button className="w-full" size="md" disabled={loading}>
            {loading ? 'ACCESSING...' : 'START SESSION'}
          </Button>
        </div>

        <div className="text-center">
          <Link 
            to="/register" 
            className="font-kr text-xs text-vls-white hover:text-vls-red transition-colors group"
          >
            계정이 없으신가요? <span className="underline underline-offset-4 decoration-vls-white group-hover:decoration-vls-red">회원가입</span>
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
