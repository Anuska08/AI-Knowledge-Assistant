'use client';

import React from 'react';
import { DropZone } from '@/components/Upload/DropZone';
import styles from './page.module.css';

export default function DocumentsPage() {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>Document Library</h1>
        <p className={styles.subtitle}>Upload files for the AI agents to analyze and retrieve answers from.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.listCol}>
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📄</div>
            <p>Your processed documents will appear here.</p>
          </div>
        </div>
        
        <div className={styles.uploadCol}>
          <DropZone />
        </div>
      </div>
    </div>
  );
}
