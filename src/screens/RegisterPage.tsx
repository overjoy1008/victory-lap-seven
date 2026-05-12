import React from 'react';
import { AuthLayout } from '../components/ui/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirebaseAuth } from '../lib/firebase/client';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = React.useState('');
  const [handle, setHandle] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [idChecked, setIdChecked] = React.useState(false);
  const [verificationSent, setVerificationSent] = React.useState(false);
  const [status, setStatus] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState<'id' | 'email' | 'submit' | null>(null);

  const normalizedHandle = handle.trim().toLowerCase();

  const readErrorMessage = async (response: Response, fallback: string) => {
    try {
      const data = await response.json();
      return data.message || fallback;
    } catch {
      return fallback;
    }
  };

  const handleCheckId = async () => {
    setError('');
    setStatus('');
    setIdChecked(false);
    setLoading('id');

    try {
      const response = await fetch('/api/auth/check-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle: normalizedHandle }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, 'ID 확인에 실패했습니다.'));
      }

      const data = await response.json();

      if (!data.available) {
        throw new Error('이미 사용 중인 ID입니다.');
      }

      setIdChecked(true);
      setStatus('ID 사용 가능.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ID 확인에 실패했습니다.');
    } finally {
      setLoading(null);
    }
  };

  const getOrCreateFirebaseUser = async () => {
    const firebaseAuth = getFirebaseAuth();

    if (password !== confirmPassword) {
      throw new Error('비밀번호가 서로 다릅니다.');
    }

    if (password.length < 6) {
      throw new Error('비밀번호는 6자 이상이어야 합니다.');
    }

    const currentUser = firebaseAuth.currentUser;

    if (currentUser?.email === email) {
      return currentUser;
    }

    try {
      const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
      await updateProfile(credential.user, { displayName });
      return credential.user;
    } catch (err) {
      const code = typeof err === 'object' && err && 'code' in err ? String(err.code) : '';

      if (code === 'auth/email-already-in-use') {
        const credential = await signInWithEmailAndPassword(firebaseAuth, email, password);
        return credential.user;
      }

      throw err;
    }
  };

  const handleSendVerification = async () => {
    setError('');
    setStatus('');
    setVerificationSent(false);
    setLoading('email');

    try {
      if (!displayName.trim()) {
        throw new Error('이름을 먼저 입력해주세요.');
      }

      const user = await getOrCreateFirebaseUser();
      const idToken = await user.getIdToken();

      const response = await fetch('/api/auth/send-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken, displayName }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, '인증 메일 발송에 실패했습니다.'));
      }

      setVerificationSent(true);
      setStatus('인증 메일을 보냈습니다. 메일 인증 후 INITIALIZE LAP을 눌러주세요.');
    } catch (err) {
      setError(err instanceof Error ? err.message : '인증 메일 발송에 실패했습니다.');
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
      if (!idChecked) {
        throw new Error('ID 중복 확인을 먼저 완료해주세요.');
      }

      const user = await getOrCreateFirebaseUser();
      await user.reload();
      const firebaseAuth = getFirebaseAuth();

      if (!firebaseAuth.currentUser?.emailVerified) {
        throw new Error('이메일 인증을 먼저 완료해주세요.');
      }

      const idToken = await firebaseAuth.currentUser.getIdToken(true);
      const response = await fetch('/api/auth/register-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken,
          handle: normalizedHandle,
          displayName,
        }),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response, '계정 생성에 실패했습니다.'));
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : '계정 생성에 실패했습니다.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <AuthLayout title="REGISTER" subtitle="IDENTITY_INIT">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Full Name" 
          type="text" 
          placeholder="Enter your name" 
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required 
        />
        
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input 
              label="ID" 
              type="text" 
              placeholder="Choose a unique ID" 
              value={handle}
              onChange={(e) => {
                setHandle(e.target.value);
                setIdChecked(false);
              }}
              required 
            />
          </div>
          <Button type="button" size="sm" variant="outline" className="h-[38px] px-3 whitespace-nowrap" onClick={handleCheckId} disabled={loading !== null}>
            {loading === 'id' ? '...' : idChecked ? 'OK' : 'CHECK'}
          </Button>
        </div>

        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input 
              label="Email Address" 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setVerificationSent(false);
              }}
              required 
            />
          </div>
          <Button type="button" size="sm" variant="outline" className="h-[38px] px-3 whitespace-nowrap" onClick={handleSendVerification} disabled={loading !== null}>
            {loading === 'email' ? '...' : verificationSent ? 'SENT' : 'VERIFY'}
          </Button>
        </div>

        <Input 
          label="Password" 
          type="password" 
          placeholder="Enter password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        <Input 
          label="Check Password" 
          type="password" 
          placeholder="Confirm password" 
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required 
        />
        {(status || error) && (
          <div className="font-kr text-[11px] leading-relaxed">
            {status && <p className="text-vls-white/60">{status}</p>}
            {error && <p className="text-vls-red">{error}</p>}
          </div>
        )}
        
        <div className="pt-2">
          <Button className="w-full" size="md" disabled={loading !== null}>
            {loading === 'submit' ? 'INITIALIZING...' : 'INITIALIZE LAP'}
          </Button>
        </div>

        <div className="text-center">
          <Link 
            to="/login" 
            className="font-kr text-xs text-vls-white hover:text-vls-red transition-colors group"
          >
            이미 계정이 있나요? <span className="underline underline-offset-4 decoration-vls-white group-hover:decoration-vls-red">로그인</span>
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
