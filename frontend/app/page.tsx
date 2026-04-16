'use client';

import React from 'react';
import Link from 'next/link';
import { BrainCircuit, ChevronRight, Database, SearchCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './page.module.css';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  return (
    <div className={styles.root}>
      
      {/* Background visual effects */}
      <div className={styles.bgBlobPrimary} />
      <div className={styles.bgBlobSecondary} />

      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.pill}>
          <BrainCircuit size={16} />
          <span>v1.0 is now live</span>
        </div>
        
        <h1 className={styles.title}>
          Precision answers from your <span className={styles.gradientText}>enterprise knowledge</span>
        </h1>
        
        <p className={styles.subtitle}>
          Upload your documents, logs, and policies. Our multi-agent RAG pipeline retrieves, generates, and fact-checks answers in real-time.
        </p>

        <div className={styles.actions}>
          <Link href="/chat">
            <Button size="lg" className={cn(styles.btnLarge, styles.btnPrimary)}>
              Start Chatting
              <ChevronRight size={20} style={{ marginLeft: '0.5rem' }} />
            </Button>
          </Link>
          <Link href="/documents">
            <Button variant="outline" size="lg" className={styles.btnLarge}>
              Upload Documents
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature grid */}
      <div className={styles.featuresGrid}>
        <div className={styles.featureCard}>
          <div className={cn(styles.featureIcon, styles.iconBlue)}>
            <Database size={24} />
          </div>
          <h3 className={styles.featureTitle}>Vector-based Retrieval</h3>
          <p className={styles.featureDesc}>
            Automatic chunking and embedding using pgVector. High-precision semantic search over thousands of documents.
          </p>
        </div>
        
        <div className={styles.featureCard}>
          <div className={cn(styles.featureIcon, styles.iconViolet)}>
            <Zap size={24} />
          </div>
          <h3 className={styles.featureTitle}>Multi-Agent LangGraph</h3>
          <p className={styles.featureDesc}>
            Queries flow through Retrieval, Answer, and Validation agents ensuring the response is comprehensive and grounded in facts.
          </p>
        </div>
        
        <div className={styles.featureCard}>
          <div className={cn(styles.featureIcon, styles.iconGreen)}>
            <SearchCheck size={24} />
          </div>
          <h3 className={styles.featureTitle}>Self-Correcting</h3>
          <p className={styles.featureDesc}>
            The validation agent scores the initial answer for factual consistency and forces retries if hallucinations are detected.
          </p>
        </div>
      </div>
    </div>
  );
}
