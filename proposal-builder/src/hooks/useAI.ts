'use client';

import { useState } from 'react';
import { useAuth } from './useAuth';
import type { ProposalGenerationInput, EmailGenerationInput } from '@/types/ai';

async function authFetch(url: string, token: string, body: unknown) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export function useAI() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function getToken() {
    if (!user) throw new Error('Not authenticated');
    return user.getIdToken();
  }

  async function generateProposal(input: ProposalGenerationInput) {
    setLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const result = await authFetch('/api/ai/generate-proposal', token, input);
      return result;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed';
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  async function generateEmail(input: EmailGenerationInput) {
    setLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const result = await authFetch('/api/ai/generate-email', token, input);
      return result;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed';
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  async function analyzeDocument(documentText: string, documentName?: string) {
    setLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const result = await authFetch('/api/ai/analyze-document', token, { documentText, documentName });
      return result;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed';
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  async function improveContent(content: string, type: string, feedback: string) {
    setLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const result = await authFetch('/api/ai/improve-content', token, { content, type, feedback });
      return result;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed';
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { generateProposal, generateEmail, analyzeDocument, improveContent, loading, error };
}
