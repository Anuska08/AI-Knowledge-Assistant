'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Database, Brain, SearchCheck, AlignLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AgentStep } from '@/lib/hooks/useStream';
import styles from './AgentVisualizer.module.css';

const steps: { id: AgentStep; label: string; icon: React.FC<any> }[] = [
  { id: 'retrieval', label: 'Retrieval', icon: Database },
  { id: 'answer', label: 'Processing', icon: Brain },
  { id: 'validation', label: 'Validation', icon: SearchCheck },
  { id: 'summary', label: 'Summary', icon: AlignLeft },
];

export function AgentVisualizer({ activeStep }: { activeStep: AgentStep | null }) {
  if (!activeStep) return null;

  const activeIndex = steps.findIndex((s) => s.id === activeStep);

  return (
    <div className={styles.root}>
      <div className={styles.scroller}>
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;
          const Icon = step.icon;

          return (
            <React.Fragment key={step.id}>
              <div className={styles.stepContainer}>
                <motion.div
                  animate={{ scale: isActive ? 1.1 : 1 }}
                  className={cn(
                    styles.iconWrapper,
                    isActive ? styles.iconWrapperActive : isPast ? styles.iconWrapperPast : styles.iconWrapperDefault
                  )}
                >
                  <Icon size={20} color={isActive || isPast ? "white" : "var(--text-tertiary)"} />
                </motion.div>
                <span className={cn(styles.label, isActive ? styles.labelActive : styles.labelDefault)}>
                  {step.label}
                </span>
                
                {/* Active pulse ring */}
                {isActive && (
                  <motion.div
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className={styles.pulse}
                  />
                )}
              </div>

              {index < steps.length - 1 && (
                <div className={styles.connector}>
                  <motion.div
                    className={styles.connectorFill}
                    initial={{ width: '0%' }}
                    animate={{ width: isPast ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                  {isActive && (
                    <motion.div
                      className={styles.connectorFill}
                      initial={{ width: '0%' }}
                      animate={{ width: '50%' }}
                      transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                    />
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
