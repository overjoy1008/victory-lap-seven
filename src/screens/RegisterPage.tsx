import React from 'react';
import { AuthLayout } from '../components/ui/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for registration
    navigate('/dashboard');
  };

  return (
    <AuthLayout title="REGISTER" subtitle="IDENTITY_INIT">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Full Name" 
          type="text" 
          placeholder="Enter your name" 
          required 
        />
        
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input 
              label="ID" 
              type="text" 
              placeholder="Choose a unique ID" 
              required 
            />
          </div>
          <Button type="button" size="sm" variant="outline" className="h-[38px] sm:h-[42px] px-3 whitespace-nowrap">
            CHECK
          </Button>
        </div>

        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input 
              label="Email Address" 
              type="email" 
              placeholder="Enter your email" 
              required 
            />
          </div>
          <Button type="button" size="sm" variant="outline" className="h-[38px] sm:h-[42px] px-3 whitespace-nowrap">
            VERIFY
          </Button>
        </div>

        <Input 
          label="Password" 
          type="password" 
          placeholder="Enter password" 
          required 
        />
        <Input 
          label="Check Password" 
          type="password" 
          placeholder="Confirm password" 
          required 
        />
        
        <div className="pt-2">
          <Button className="w-full" size="md">
            INITIALIZE LAP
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
