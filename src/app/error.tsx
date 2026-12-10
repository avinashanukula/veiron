'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ minHeight: '100svh', background: '#050505', color: '#fff', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div>
        <h1 style={{ fontWeight: 800, fontSize: 'clamp(32px, 6vw, 72px)', letterSpacing: '-0.04em', margin: 0 }}>Something went wrong.</h1>
        <p style={{ fontSize: 18, margin: '16px 0 24px' }}>The page failed to load. Try again, and if it keeps happening write to teamveiron@gmail.com.</p>
        <button type="button" onClick={reset} style={{ padding: '14px 22px', background: '#fff', color: '#000', border: 0, fontWeight: 600, cursor: 'pointer' }}>Try again</button>
      </div>
    </div>
  );
}
