'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File as FileIcon, X, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Spinner } from '../ui/Spinner';
import { cn } from '@/lib/utils';
import { fetcher } from '@/lib/api';
import styles from './DropZone.module.css';

export function DropZone({ onUploadComplete }: { onUploadComplete?: () => void }) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
    setError(null);
    setSuccess(false);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxSize: 50 * 1024 * 1024,
  });

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);
    setError(null);
    setSuccess(false);
    
    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        
        await fetcher('/upload-doc', {
          method: 'POST',
          body: formData,
        });
      }
      setSuccess(true);
      setFiles([]);
      if (onUploadComplete) onUploadComplete();
    } catch (err: any) {
      setError(err.message || 'Error uploading files');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className={styles.wrapper}>
      <div 
        {...getRootProps()} 
        className={cn(
          styles.dropzone,
          isDragActive && styles.dropzoneActive
        )}
      >
        <input {...getInputProps()} />
        <div className={styles.iconCircle}>
          <UploadCloud className={cn("w-8 h-8", isDragActive ? styles.iconActive : styles.iconDefault)} />
        </div>
        <h3 className={styles.title}>
          {isDragActive ? "Drop files here" : "Drag & drop documents here"}
        </h3>
        <p className={styles.subtitle}>
          Support for PDF, TXT, and DOCX up to 50MB
        </p>
        <Button variant="secondary" onClick={(e) => { e.preventDefault(); }}>
          Browse Files
        </Button>
      </div>

      {files.length > 0 && (
        <div className={styles.uploadQueue}>
          <h4 className={styles.queueHeader}>Ready to upload</h4>
          <div className={styles.fileList}>
            {files.map((f, idx) => (
              <div key={`${f.name}-${idx}`} className={styles.fileItem}>
                <div className={styles.fileInfo}>
                  <FileIcon size={20} color="var(--accent-primary)" />
                  <span className={styles.fileName}>{f.name}</span>
                  <span className={styles.fileSize}>
                    {(f.size / 1024 / 1024).toFixed(1)} MB
                  </span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); removeFile(idx); }}
                  className={styles.removeBtn}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>

          {error && <div className={styles.errorText}>{error}</div>}

          <Button 
            style={{ width: '100%', boxShadow: 'var(--shadow-glow)' }} 
            onClick={(e) => { e.stopPropagation(); handleUpload(); }}
            disabled={uploading}
          >
            {uploading ? (
              <><Spinner size="sm" style={{ marginRight: '0.5rem', color: 'white' }} /> Uploading & Processing...</>
            ) : (
              "Upload and Extract Embeddings"
            )}
          </Button>
        </div>
      )}

      {success && !uploading && files.length === 0 && (
        <div className={styles.successBanner}>
          <CheckCircle size={24} className={styles.successIcon} />
          <p style={{ fontWeight: 500, fontSize: '0.875rem' }}>Upload successful! Documents are now being processed in the background.</p>
        </div>
      )}
    </Card>
  );
}
