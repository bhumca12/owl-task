import { Request, Response } from 'express';
import { createTranscription, getAllTranscriptions } from '../services/transcriptionService';
import { z } from 'zod';

const audioUrlSchema = z.object({
  audioUrl: z.string().url({ message: 'Invalid URL' }).min(1),
});

export const postTranscription = async (req: Request, res: Response) => {
  try {
    const validated = audioUrlSchema.safeParse(req.body);
    if (!validated.success) return res.status(400).json({ id: '' });
    const { audioUrl } = validated.data;

    const transcription = await createTranscription(audioUrl) as { _id: { toString(): string } };
   return res.status(201).json({ id: transcription._id.toString() });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ id: '' });
  }
};

export const getTranscriptions = async (req: Request, res: Response) => {
  try {
    const transcriptions = await getAllTranscriptions();
    return res.json(transcriptions);
  } catch (err) {
    console.error(err);
   return res.status(500).json([]);
  }
};