import Link from 'next/link';

export default function CSSModulesDashboard() {
  return (
    <div>
      <header>
        <h1>CSS Modules Dashboard</h1>
        <Link href="/">← Back to Home</Link>
      </header>
      <main>
        <p>Dashboard implemented with CSS Modules</p>
        <p>Components and styling will be implemented in Phase 2</p>
      </main>
    </div>
  );
}