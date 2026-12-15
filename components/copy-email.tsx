'use client';

import { useState } from 'react';
import { CopySimpleIcon } from '@phosphor-icons/react';

export function CopyEmail({ email, copy, copied, failed }: {
  email: string; copy: string; copied: string; failed: string;
}) {
  const [message, setMessage] = useState('');
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage(copied);
    } catch {
      setMessage(failed);
    }
  }
  return (
    <>
      <button type="button" className="copy-email" onClick={handleCopy}>
        <CopySimpleIcon size={18} aria-hidden /> {copy}
      </button>
      <span role="status">{message}</span>
    </>
  );
}
