'use client';

import React from 'react';
import { LayoutDashboard, MessageSquareText, Files, BarChart3, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import styles from './page.module.css';

export default function DashboardPage() {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>Overview</h1>
        <p className={styles.subtitle}>Welcome back to your Agentic RAG assistant.</p>
      </div>

      <div className={styles.statsGrid}>
        {[
          { label: 'Total Queries', value: '0', icon: MessageSquareText },
          { label: 'Documents Processed', value: '0', icon: Files },
          { label: 'Avg Confidence', value: '-', icon: TrendingUp },
          { label: 'Active Agents', value: '4', icon: LayoutDashboard },
        ].map((stat, i) => (
          <Card key={i} className={styles.statCard}>
            <CardHeader className={styles.statHeader}>
              <CardTitle className={styles.statTitle}>{stat.label}</CardTitle>
              {<stat.icon size={16} color="var(--text-tertiary)" />}
            </CardHeader>
            <CardContent>
              <div className={styles.statValue}>{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className={styles.mainGrid}>
        <Card className={styles.activityCol}>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest interactions and document uploads</CardDescription>
          </CardHeader>
          <CardContent className={styles.activityContent}>
            No recent activity found.
          </CardContent>
        </Card>
        
        <Card className={styles.contextCol}>
          <div className={styles.contextIconWrapper}>
            <Files size={32} />
          </div>
          <h3 className={styles.contextTitle}>Need context?</h3>
          <p className={styles.contextDesc}>Upload logs, PDFs, or docs to start chatting with the agent.</p>
          <Link href="/documents" className={styles.contextBtn}>
            Go to Documents
          </Link>
        </Card>
      </div>
    </div>
  );
}
