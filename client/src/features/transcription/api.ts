import { createAsyncThunk } from '@reduxjs/toolkit';
import type { Transcription } from '../../types';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? process.env.REACT_APP_API_BASE_URL;

export const postTranscription = createAsyncThunk(
  'transcription/postTranscription',
  async (audioUrl: string) => {
    const response = await fetch(`${API_BASE_URL}/transcription`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioUrl }),
    });
    if (!response.ok) throw new Error('Failed to create transcription');
    const { id } = await response.json();
    return { _id: id, audioUrl, transcription: 'transcribed text', createdAt: new Date().toISOString() } as Transcription;
  }
);

export const getTranscriptions = createAsyncThunk(
  'transcription/getTranscriptions',
  async () => {
    const response = await fetch(`${API_BASE_URL}/transcriptions`);
    if (!response.ok) throw new Error('Failed to fetch transcriptions');
    return await response.json() as Transcription[];
  }
);