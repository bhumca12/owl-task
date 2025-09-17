import axios from 'axios';
import TranscriptionModel from '../models/transcriptionModel';

const mockTranscribe = (): string => {
  return 'transcribed text';
};
const mockDownload = async (url: string, retries: number = 3): Promise<any> => {
  try {
    
    await new Promise(resolve => setTimeout(resolve, 100));
    if (!url || !url.startsWith('http')) {
      throw new Error(`Invalid URL format: ${url}`);
    }
    return {
      status: 200,
      headers: {
        'content-type': 'audio/mpeg',
        'content-length': '1024'
      }
    };
    
  } catch (err: any) {
    if (retries > 0) {
     
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockDownload(url, retries - 1);
    }
    throw new Error(`Download failed after retries: ${err.message}`);
  }
};



export const createTranscription = async (audioUrl: string) => {
  
    await mockDownload(audioUrl);
    const transcription = mockTranscribe();
    const newTranscription = new TranscriptionModel({ audioUrl, transcription });
    await newTranscription.save();
    return newTranscription;
};

export const getAllTranscriptions = async () => {
  return TranscriptionModel.find({});
};