import { useState, useCallback, useRef } from 'react';

export type AgentStep = 'retrieval' | 'answer' | 'validation' | 'summary';

export interface StreamState {
  isStreaming: boolean;
  text: string;
  activeStep: AgentStep | null;
  error: string | null;
}

export function useStream() {
  const [state, setState] = useState<StreamState>({
    isStreaming: false,
    text: '',
    activeStep: null,
    error: null,
  });
  
  const abortControllerRef = useRef<AbortController | null>(null);

  const startStream = useCallback(async (
    query: string, 
    conversationId?: string | null,
    onComplete?: (data: any) => void
  ) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    abortControllerRef.current = new AbortController();
    
    setState({
      isStreaming: true,
      text: '',
      activeStep: 'retrieval',
      error: null,
    });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          conversation_id: conversationId,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error('Failed to start stream');
      }

      if (!response.body) throw new Error('ReadableStream not yet supported in this browser.');

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      let done = false;
      let streamedText = '';

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n\n');
          
          for (const line of lines) {
            if (line.startsWith('event: ')) {
              const eventType = line.substring(7, line.indexOf('\n'));
              const dataStr = line.substring(line.indexOf('data: ') + 6);
              
              if (!dataStr) continue;
              
              try {
                const data = JSON.parse(dataStr);
                
                if (eventType === 'agent_step') {
                  setState(prev => ({ ...prev, activeStep: data.step as AgentStep }));
                } else if (eventType === 'token') {
                  streamedText += data.token;
                  setState(prev => ({ ...prev, text: streamedText }));
                } else if (eventType === 'complete') {
                  if (onComplete) onComplete(data);
                  setState(prev => ({ ...prev, isStreaming: false, activeStep: null }));
                } else if (eventType === 'error') {
                  setState(prev => ({ ...prev, error: data.message, isStreaming: false }));
                }
              } catch (e) {
                // Ignore parse errors for incomplete chunks
              }
            }
          }
        }
      }
    } catch (err: any) {
      if (err.name === 'AbortError') return;
      setState(prev => ({ ...prev, error: err.message, isStreaming: false }));
    }
  }, []);

  const stopStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setState(prev => ({ ...prev, isStreaming: false }));
    }
  }, []);

  return { ...state, startStream, stopStream };
}
