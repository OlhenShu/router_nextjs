import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/" className="counter" style={{ marginTop: '20px', textDecoration: 'none' }}>
        Return Home
      </Link>
    </div>
  );
}
