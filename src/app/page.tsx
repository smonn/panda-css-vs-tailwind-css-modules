import Link from "next/link";
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.header}>
        <h1 className={styles.title}>
          Next.js Styling Performance Comparison
        </h1>
        <p className={styles.subtitle}>
          Compare rendering performance and development experience between CSS Modules and Panda CSS in identical dashboard implementations
        </p>
      </main>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>CSS Modules</h2>
          <p className={styles.cardDescription}>
            Traditional CSS with scoped class names. Co-located .module.css files with Tailwind utilities and custom styles.
          </p>
          <Link href="/css-modules/dashboard" className={styles.cardLink}>
            View CSS Modules Demo →
          </Link>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Panda CSS</h2>
          <p className={styles.cardDescription}>
            Build-time CSS-in-JS with type safety. Zero-runtime styles generated from design tokens and utility functions.
          </p>
          <Link href="/panda-css/dashboard" className={styles.cardLink}>
            View Panda CSS Demo →
          </Link>
        </div>
      </div>

      <div className={styles.features}>
        <h3 className={styles.featuresTitle}>Comparison Features</h3>
        <div className={styles.featuresList}>
          <span className={styles.feature}>Button Components</span>
          <span className={styles.feature}>Card Layouts</span>
          <span className={styles.feature}>Dashboard Widgets</span>
          <span className={styles.feature}>TypeScript Integration</span>
          <span className={styles.feature}>Performance Metrics</span>
          <span className={styles.feature}>Build Size Analysis</span>
        </div>
      </div>

      <footer className={styles.footer}>
        <p>Both implementations provide identical functionality and visual design</p>
      </footer>
    </div>
  );
}
