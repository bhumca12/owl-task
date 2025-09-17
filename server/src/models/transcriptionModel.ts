import mongoose, { Schema, Document } from 'mongoose';
import { ITranscription } from '../types';

const transcriptionSchema: Schema = new Schema({
  audioUrl: { type: String, required: true },
  transcription: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
},{versionKey: false});

export default mongoose.model<ITranscription>('Transcription', transcriptionSchema);