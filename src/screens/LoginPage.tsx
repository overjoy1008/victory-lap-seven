import React from 'react';
import { AuthLayout } from '../components/ui/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for login
    navigate('/dashboard');
  };

  return (
    <AuthLayout title="LOGIN" subtitle="SESSION_ACCESS">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        <Input 
          label="ID / Email Address" 
          type="text" 
          placeholder="Enter ID or email" 
          required 
        />
        <Input 
          label="Password" 
          type="password" 
          placeholder="Enter your password" 
          required 
        />
        
        <div className="pt-1 sm:pt-2">
          <Button className="w-full" size="md">
            START SESSION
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
