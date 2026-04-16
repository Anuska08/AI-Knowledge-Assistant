'use client';

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { User, Sparkles, CheckCircle2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import styles from './MessageBubble.module.css';

interface Source {
  chunk_id: string;
  document_id: string;
  excerpt: string;
  relevance: number;
}

export interface MessageProps {
  role: 'user' | 'assistant';
  content: string;
  confidenceScore?: number;
  sources?: Source[];
  processingTimeMs?: number;
}

export function MessageBubble({ message }: { message: MessageProps }) {
  const isUser = message.role === 'user';
  const [showSources, setShowSources] = useState(false);

  return (
    <div className={cn(styles.root, !isUser && styles.isAssistant)}>
      <div className={styles.avatarContainer}>
        {isUser ? (
          <div className={cn(styles.avatar, styles.userAvatar)}>
            <User size={16} />
          </div>
        ) : (
          <div className={cn(styles.avatar, styles.aiAvatar)}>
            <Sparkles size={16} />
          </div>
        )}
      </div>

      <div className={styles.content}>
        {!isUser && (
          <div className={styles.header}>
            <span className={styles.author}>Knowledge AI</span>
            {message.confidenceScore !== undefined && (
              <Badge variant={message.confidenceScore > 0.8 ? 'success' : message.confidenceScore > 0.5 ? 'warning' : 'error'}>
                {message.confidenceScore > 0.8 ? <CheckCircle2 size={12} style={{ marginRight: '4px' }} /> : <AlertCircle size={12} style={{ marginRight: '4px' }} />}
                {(message.confidenceScore * 100).toFixed(0)}% Confidence
              </Badge>
            )}
            {message.processingTimeMs && (
              <span className={styles.time}>
                {(message.processingTimeMs / 1000).toFixed(1)}s
              </span>
            )}
          </div>
        )}

        <div className="prose prose-invert">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Sources Section */}
        {message.sources && message.sources.length > 0 && (
          <div>
            <button
              onClick={() => setShowSources(!showSources)}
              className={styles.sourcesToggle}
            >
              {showSources ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              {message.sources.length} Sources Referenced
            </button>
            
            {showSources && (
              <div className={styles.sourcesGrid}>
                {message.sources.map((source, idx) => (
                  <Card key={idx} className={styles.sourceCard}>
                    <div className={styles.sourceHeader}>
                      <span className={styles.sourceTitle} title={source.document_id}>
                        Doc {source.document_id.slice(0, 6)}
                      </span>
                      <span className={styles.sourceScore}>Score {(source.relevance * 100).toFixed(0)}%</span>
                    </div>
                    <p className={styles.sourceExcerpt}>
                      "{source.excerpt}"
                    </p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
