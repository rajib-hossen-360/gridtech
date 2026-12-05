import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { GridtechLogo } from '@/components/ReebeloMarks';

interface LoginDialogProps {
  open: boolean;
  userEmail: string | null;
  onClose: () => void;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
}

export function LoginDialog({
  open,
  userEmail,
  onClose,
  onSignIn,
  onSignOut,
}: LoginDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [emailInput, setEmailInput] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="CenterModal w-full max-w-[420px]"
      aria-labelledby="login-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <GridtechLogo size="sm" />
        <button
          type="button"
          autoFocus
          aria-label="Close sign in dialog"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-6">
        {userEmail ? (
          <div className="space-y-4 text-center">
            <CheckCircle2 size={36} className="mx-auto text-[#008A5E]" />
            <h1 id="login-dialog-title" className="text-lg font-bold text-[#1F2323]">
              Signed in as {userEmail}
            </h1>
            <p className="text-xs text-gray-600">
              Your warranty certificates, order tracking, and trade-in quotes are active.
            </p>
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full rounded-md border border-[#1F2323] py-2.5 text-xs font-bold text-[#1F2323] hover:bg-gray-50"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!emailInput.trim()) return;
              onSignIn(emailInput.trim());
              setEmailInput('');
              onClose();
            }}
            className="space-y-4"
          >
            <div>
              <h1 id="login-dialog-title" className="text-lg font-bold text-[#1F2323]">
                Sign in or create an account
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Track orders, manage 12-month warranty claims, and access trade-in quotes.
              </p>
            </div>

            <div>
              <label htmlFor="login-email-input" className="mb-1 block text-xs font-semibold">
                Email address
              </label>
              <input
                id="login-email-input"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="demo.user@example.com"
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#1F2323]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#1F2323] py-3 text-sm font-bold text-white hover:bg-black"
            >
              Continue with Email
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
