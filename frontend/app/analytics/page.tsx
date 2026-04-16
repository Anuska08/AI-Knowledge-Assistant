'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import styles from './page.module.css';

export default function AnalyticsPage() {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>Analytics</h1>
        <p className={styles.subtitle}>Monitor usage, agent performance, and response quality.</p>
      </div>

      <div className={styles.grid}>
        <Card className={styles.chartCard}>
          <p>Query Volume Chart Placeholder</p>
          <span className={styles.chartNote}>Requires Recharts & API integration</span>
        </Card>
        
        <Card className={styles.chartCard}>
          <p>Confidence Distribution Placeholder</p>
          <span className={styles.chartNote}>Requires Recharts & API integration</span>
        </Card>
      </div>
    </div>
  );
}
