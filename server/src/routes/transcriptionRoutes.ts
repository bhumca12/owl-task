import express from 'express';
import { postTranscription, getTranscriptions } from '../controllers/transcriptionController';

const router = express.Router();

router.post('/transcription', postTranscription);
router.get('/transcriptions', getTranscriptions);

export default router;