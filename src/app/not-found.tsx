import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ minHeight: '100svh', background: '#000', color: '#fff', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div>
        <h1 style={{ fontWeight: 800, fontSize: 'clamp(48px, 12vw, 160px)', letterSpacing: '-0.04em', lineHeight: 0.95, margin: 0 }}>404</h1>
        <p style={{ fontSize: 18, margin: '16px 0 24px' }}>That page does not exist.</p>
        <Link href="/" style={{ borderBottom: '2px solid #fff', paddingBottom: 2 }}>Back to Veiron</Link>
      </div>
    </div>
  );
}
