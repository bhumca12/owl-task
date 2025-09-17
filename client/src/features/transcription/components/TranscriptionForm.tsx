import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import type { RootState } from '../../../store/store';
import { postTranscription } from '../api';

const TranscriptionForm = () => {
  const [audioUrl, setAudioUrl] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const { status, error } = useSelector((state: RootState) => state.transcription);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (audioUrl) dispatch(postTranscription(audioUrl));
    setAudioUrl('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4">
      <input
        type="url"
        value={audioUrl}
        onChange={(e) => setAudioUrl(e.target.value)}
        placeholder="Enter audio URL"
        className="border p-2 mr-2 w-full md:w-auto"
        required
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded" disabled={status === 'loading'}>
        {status === 'loading' ? 'Processing...' : 'Transcribe'}
      </button>
      {error && <p className="text-red-500 mt-2">Error: {error}</p>}
    </form>
  );
};

export default TranscriptionForm;