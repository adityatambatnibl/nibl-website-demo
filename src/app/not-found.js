import Link from 'next/link';

export default function NotFound() {
  return (
    <section><div className="wrap" style={{ textAlign: 'center' }}>
      <h1 className="t">Page not found</h1>
      <p className="lead" style={{ margin: '0 auto 24px' }}>The page you are looking for has moved or does not exist.</p>
      <Link className="btn" href="/products/">Browse products</Link>
    </div></section>
  );
}
