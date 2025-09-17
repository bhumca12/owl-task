import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Transcription } from '../../types';
import { postTranscription, getTranscriptions } from './api';

interface TranscriptionState {
  transcriptions: Transcription[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: TranscriptionState = {
  transcriptions: [],
  status: 'idle',
  error: null,
};

const transcriptionSlice = createSlice({
  name: 'transcription',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postTranscription.pending, (state) => { state.status = 'loading'; })
      .addCase(postTranscription.fulfilled, (state, action: PayloadAction<Transcription>) => {
        state.status = 'succeeded';
        state.transcriptions.push(action.payload);
        state.error = null;
      })
      .addCase(postTranscription.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Unknown error';
      })
      .addCase(getTranscriptions.pending, (state) => { state.status = 'loading'; })
      .addCase(getTranscriptions.fulfilled, (state, action: PayloadAction<Transcription[]>) => {
        state.status = 'succeeded';
        state.transcriptions = action.payload;
        state.error = null;
      })
      .addCase(getTranscriptions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Unknown error';
      });
  },
});

export default transcriptionSlice.reducer;