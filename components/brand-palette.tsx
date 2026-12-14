'use client';

import { useState } from 'react';
import { CopyIcon, CheckIcon } from '@phosphor-icons/react';
import { palette } from '@/lib/brand';

type Props = { names: readonly string[]; copy: string; copied: string; manual: string };

export function BrandPalette({ names, copy, copied, manual }: Props) {
  const [status, setStatus] = useState('');
  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setStatus(hex);
    } catch {
      setStatus('manual');
    }
  }

  return (
    <div className="brand-swatches">
      {palette.map((hex, i) => {
        const Icon = status === hex ? CheckIcon : CopyIcon;
        return (
          <div className="brand-swatch" key={hex}>
            <span className="brand-sample" style={{ backgroundColor: hex }} />
            <div>
              <span>{names[i]}</span>
              <div className="brand-code">
                <code>{hex}</code>
                <button type="button" onClick={() => copyHex(hex)} aria-label={`${copy} ${hex}`}>
                  <Icon size={19} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
      <span className={status === 'manual' ? 'brand-manual' : 'sr-only'} role="status">
        {status === 'manual' ? manual : status ? `${copied} ${status}` : ''}
      </span>
    </div>
  );
}
