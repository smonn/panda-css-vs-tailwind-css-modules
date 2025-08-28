import Link from 'next/link';
import Button from '../(components)/Button';
import Card from '../(components)/Card';
import { css } from '@/styled-system/css';

const container = css({
  p: '8',
  minH: '100vh',
});

const header = css({
  mb: '8',
});

const headerTitle = css({
  fontSize: '2xl',
  lineHeight: '8', // 2rem, matches Tailwind text-2xl line height
  mb: '4',
  fontWeight: 'semibold',
});

const backLink = css({
  color: 'blue.600',
  textDecoration: 'underline',
  _hover: { color: 'blue.700' },
});

const grid = css({
  display: 'grid',
  gap: '8',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  mb: '12',
});

const buttonGroup = css({
  display: 'flex',
  gap: '4',
  flexWrap: 'wrap',
  mb: '4',
});

const metric = css({
  mb: '4',
});

const metricValue = css({
  fontSize: '2xl',
  lineHeight: '8', // 2rem, matches Tailwind text-2xl line height
  fontWeight: 'bold',
  color: 'green.600',
});

const metricValueDefault = css({
  fontSize: '2xl',
  lineHeight: '8', // 2rem, matches Tailwind text-2xl line height
  fontWeight: 'bold',
});

const metricLabel = css({
  fontSize: 'base',
  lineHeight: '6', // 1.5rem, matches Tailwind base line height
  color: 'gray.600',
});

const activityList = css({
  spaceY: '0',
});

const activityItem = css({
  py: '2',
  borderBottom: '1px solid',
  borderColor: 'gray.200',
  '&:last-child': {
    borderBottom: 'none',
  },
});

const activityTitle = css({
  fontSize: 'base',
  lineHeight: '6', // 1.5rem, matches Tailwind base line height
  fontWeight: 'medium',
});

const activityTime = css({
  fontSize: 'sm',
  lineHeight: '5', // 1.25rem, matches Tailwind text-sm line height
  color: 'gray.600',
});

const performanceGrid = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '8',
});

const performanceMetric = css({
  textAlign: 'center',
});

const performanceValue = css({
  fontSize: 'xl',
  lineHeight: '7', // 1.75rem, matches Tailwind text-xl line height
  fontWeight: 'bold',
});

const performanceLabel = css({
  fontSize: 'base',
  lineHeight: '6', // 1.5rem, matches Tailwind base line height
  color: 'gray.600',
});

export default function PandaCssDashboard() {
  return (
    <div className={container}>
      <header className={header}>
        <h1 className={headerTitle}>Panda CSS Dashboard</h1>
        <Link href="/" className={backLink}>
          ← Back to Home
        </Link>
      </header>
      
      <main>
        <div className={grid}>
          <Card title="Button Variants" variant="default">
            <div className={buttonGroup}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className={buttonGroup}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className={buttonGroup}>
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
            </div>
          </Card>

          <Card title="Analytics" variant="elevated" actions={
            <Button variant="secondary" size="sm">View Details</Button>
          }>
            <div className={metric}>
              <div className={metricValue}>+12%</div>
              <div className={metricLabel}>Monthly growth</div>
            </div>
            <div className={metric}>
              <div className={metricValueDefault}>1,234</div>
              <div className={metricLabel}>Total users</div>
            </div>
          </Card>

          <Card title="Recent Activity" variant="outlined">
            <div className={activityList}>
              <div className={activityItem}>
                <div className={activityTitle}>User registered</div>
                <div className={activityTime}>2 minutes ago</div>
              </div>
              <div className={activityItem}>
                <div className={activityTitle}>Order completed</div>
                <div className={activityTime}>5 minutes ago</div>
              </div>
              <div className={activityItem}>
                <div className={activityTitle}>Payment processed</div>
                <div className={activityTime}>12 minutes ago</div>
              </div>
            </div>
          </Card>
        </div>

        <Card title="Performance Metrics" variant="default">
          <div className={performanceGrid}>
            <div className={performanceMetric}>
              <div className={performanceValue}>740ms</div>
              <div className={performanceLabel}>Build Time</div>
            </div>
            <div className={performanceMetric}>
              <div className={performanceValue}>Panda CSS</div>
              <div className={performanceLabel}>Styling Approach</div>
            </div>
            <div className={performanceMetric}>
              <div className={performanceValue}>Fast</div>
              <div className={performanceLabel}>HMR Speed</div>
            </div>
            <div className={performanceMetric}>
              <div className={performanceValue}>TypeScript</div>
              <div className={performanceLabel}>Type Safety</div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}