import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TranscriptionForm from './features/transcription/components/TranscriptionForm';
import TranscriptionList from './features/transcription/components/TranscriptionList';
import type { AppDispatch } from './store/store';
import type { RootState } from './store/store';
import { getTranscriptions } from './features/transcription/api';

const App = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { transcriptions, status, error } = useSelector((state: RootState) => state.transcription) as {
    transcriptions: Transcription[]; // Use the correct type for transcriptions
    status: string;
    error: string | null;
  };

  useEffect(() => {
    dispatch(getTranscriptions());
  }, [dispatch]);

  if (status === 'loading') return <p className="text-center">Loading...</p>;
  if (status === 'failed') return <p className="text-red-500 text-center">Error: {error}</p>;

  return (
    <div className="">
      <h1 className="text-2xl font-bold mb-4 text-center">VoiceOwl Transcription UI</h1>
      <TranscriptionForm />
      <TranscriptionList transcriptions={transcriptions} />
    </div>
  );
};

export default App;