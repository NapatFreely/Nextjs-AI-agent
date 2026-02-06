import { APP_CONFIG } from '@/config';
import { Button as MuiButton } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import Button from '@/components/Button';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className="container animate-fade-in">
        <header className={styles.header}>
          <h1 className={styles.title}>Next.js Premium Lab</h1>
          <p className={styles.subtitle}>
            A state-of-the-art Next.js project template built for speed and aesthetics.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <MuiButton
              variant="text"
              href={APP_CONFIG.figmaUrl}
              target="_blank"
              startIcon={<LaunchIcon />}
              sx={{ color: 'var(--primary)' }}
            >
              Figma Design System
            </MuiButton>
          </div>
        </header>

        <section className={styles.grid}>
          <div className={`${styles.card} glass`}>
            <h3>Tech Stack</h3>
            <ul>
              <li>Next.js 15 (App Router)</li>
              <li>TypeScript</li>
              <li>MUI v6 & React Query</li>
              <li>Storybook & Vitest</li>
            </ul>
          </div>

          <div className={`${styles.card} glass`}>
            <h3>Features</h3>
            <p>Husky git hooks, custom ESLint/Prettier, and responsive layouts.</p>
            <div className={styles.actions}>
              <Button>Get Started</Button>
              <Button variant="outline">Learn More</Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
