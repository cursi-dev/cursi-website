import { hashedAsset } from '@/lib/generated/assets.mjs';

/** Ponto justo wordmark. Light and dark files swap with the page theme. */
export function Wordmark({ size = 'header' }: { size?: 'header' | 'footer' }) {
  const height = size === 'footer' ? 22 : 26;
  const width = Math.round(height * (800 / 254.586));
  return (
    <span className={`wordmark wordmark-${size}`}>
      <img className="wm-light" src={hashedAsset('brand/cursi-wordmark-light.svg')} alt="" width={width} height={height} />
      <img className="wm-dark" src={hashedAsset('brand/cursi-wordmark-dark.svg')} alt="" width={width} height={height} />
    </span>
  );
}
