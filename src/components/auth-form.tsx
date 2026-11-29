'use client';

import { useActionState } from 'react';
import { useState } from 'react';
import { Eye, EyeOff, Loader2, Mail, Lock, User } from 'lucide-react';
import { signInAction } from '@/app/actions/auth';
import { signUpAction } from '@/app/actions/auth';

interface AuthFormProps {
  submitLabel: string;
  mode: 'login' | 'register';
}

export function AuthForm({ submitLabel, mode }: AuthFormProps) {
  const action = mode === 'register' ? signUpAction : signInAction;
  const [state, formAction] = useActionState(action, { error: undefined, success: undefined });
  const [showPassword, setShowPassword] = useState(false);
  const isPending = typeof state === 'object' && state !== null && 'pending' in state;

  return (
    <form action={formAction} className="auth-form" noValidate>
      {mode === 'register' && (
        <div className="field">
          <label htmlFor="fullName">Nama lengkap</label>
          <div className="input-wrapper">
            <User className="input-icon" aria-hidden="true" />
            <input id="fullName" name="fullName" type="text" autoComplete="name" required disabled={isPending} placeholder="Nama Anda" />
          </div>
        </div>
      )}
      <div className="field">
        <label htmlFor="email">Email</label>
        <div className="input-wrapper">
          <Mail className="input-icon" aria-hidden="true" />
          <input id="email" name="email" type="email" autoComplete="email" required disabled={isPending} placeholder="email@contoh.com" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="password">Kata sandi</label>
        <div className="input-wrapper">
          <Lock className="input-icon" aria-hidden="true" />
          <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required disabled={isPending} placeholder="Minimal 8 karakter" />
          <button type="button" className="icon-btn" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>
            {showPassword ? <EyeOff className="icon" aria-hidden="true" /> : <Eye className="icon" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {state.error && <div className="alert alert-error" role="alert">{state.error}</div>}
      {state.success && <div className="alert alert-success" role="status">{state.success}</div>}
      <button type="submit" className="button button-primary button-block" disabled={isPending}>
        {isPending ? <Loader2 className="spinner" aria-hidden="true" /> : submitLabel}
      </button>
    </form>
  );
}
