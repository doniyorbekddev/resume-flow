'use client';

import React, { useEffect, useState } from 'react';
import { APP_CONFIG } from '@/lib/config';
import { Button } from '@/components/ui/button';

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  google_not_configured:
    'Google Sign-In is not configured on the server yet. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in the backend environment.',
  google_cancelled: 'Google sign-in was cancelled. You can try again or use email.',
  google_invalid_state: 'Sign-in session expired. Please try continuing with Google again.',
  google_auth_failed: 'Could not complete Google sign-in. Please try again.',
};

export function useOAuthErrorFromQuery(): string | null {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('error');
    if (code && OAUTH_ERROR_MESSAGES[code]) {
      setMessage(OAUTH_ERROR_MESSAGES[code]);
    }
  }, []);

  return message;
}

interface GoogleAuthButtonProps {
  from: 'login' | 'register';
  label?: string;
}

export function GoogleAuthButton({
  from,
  label = 'Continue with Google',
}: GoogleAuthButtonProps) {
  const handleGoogleSignIn = () => {
    const params = new URLSearchParams({ from });
    if (typeof window !== 'undefined') {
      const requestedTemplate = new URLSearchParams(window.location.search).get('template');
      if (requestedTemplate) {
        params.set('template', requestedTemplate);
      }
    }
    window.location.href = `${APP_CONFIG.apiUrl}/auth/google?${params.toString()}`;
  };

  return (
    <div className="space-y-4">
      <Button
        type="button"
        variant="outline"
        className="w-full gap-2.5 bg-background font-medium"
        onClick={handleGoogleSignIn}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        {label}
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
          <span className="bg-card px-2 text-muted-foreground">or continue with email</span>
        </div>
      </div>
    </div>
  );
}
