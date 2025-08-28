import Link from 'next/link';
import Button from '../(components)/Button';
import Card from '../(components)/Card';
import styles from './page.module.css';

export default function CSSModulesDashboard() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>CSS Modules Dashboard</h1>
        <Link href="/" className={styles.backLink}>
          ← Back to Home
        </Link>
      </header>
      
      <main>
        <div className={styles.grid}>
          <Card title="Button Variants" variant="default">
            <div className={styles.buttonGroup}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className={styles.buttonGroup}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className={styles.buttonGroup}>
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
            </div>
          </Card>

          <Card title="Analytics" variant="elevated" actions={
            <Button variant="secondary" size="sm">View Details</Button>
          }>
            <div className={styles.metric}>
              <div className={styles.metricValue}>+12%</div>
              <div className={styles.metricLabel}>Monthly growth</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValueDefault}>1,234</div>
              <div className={styles.metricLabel}>Total users</div>
            </div>
          </Card>

          <Card title="Recent Activity" variant="outlined">
            <div className={styles.activityList}>
              <div className={styles.activityItem}>
                <div className={styles.activityTitle}>User registered</div>
                <div className={styles.activityTime}>2 minutes ago</div>
              </div>
              <div className={styles.activityItem}>
                <div className={styles.activityTitle}>Order completed</div>
                <div className={styles.activityTime}>5 minutes ago</div>
              </div>
              <div className={styles.activityItem}>
                <div className={styles.activityTitle}>Payment processed</div>
                <div className={styles.activityTime}>12 minutes ago</div>
              </div>
            </div>
          </Card>
        </div>

        <Card title="Performance Metrics" variant="default">
          <div className={styles.performanceGrid}>
            <div className={styles.performanceMetric}>
              <div className={styles.performanceValue}>740ms</div>
              <div className={styles.performanceLabel}>Build Time</div>
            </div>
            <div className={styles.performanceMetric}>
              <div className={styles.performanceValue}>CSS Modules</div>
              <div className={styles.performanceLabel}>Styling Approach</div>
            </div>
            <div className={styles.performanceMetric}>
              <div className={styles.performanceValue}>Fast</div>
              <div className={styles.performanceLabel}>HMR Speed</div>
            </div>
            <div className={styles.performanceMetric}>
              <div className={styles.performanceValue}>TypeScript</div>
              <div className={styles.performanceLabel}>Type Safety</div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}