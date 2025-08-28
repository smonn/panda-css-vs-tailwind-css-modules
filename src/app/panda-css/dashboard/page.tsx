import Link from 'next/link';

export default function PandaCssDashboard() {
  return (
    <div>
      <header>
        <h1>Panda CSS Dashboard</h1>
        <Link href="/">← Back to Home</Link>
      </header>
      <main>
        <p>Dashboard implemented with Panda CSS</p>
        <p>Components and styling will be implemented in Phase 2</p>
      </main>
    </div>
  );
}