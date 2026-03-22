export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Next.js Backend</h1>
      <p>This is a backend-only project. API routes are available under <code>/api/*</code>.</p>
      <p>Check health: <a href="/api/health">/api/health</a></p>
    </main>
  );
}
