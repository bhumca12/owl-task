import type { Transcription } from '../../../types';

interface TranscriptionListProps {
  transcriptions: Transcription[];
}

const TranscriptionList = ({ transcriptions }: TranscriptionListProps) => {
  interface FormatDate {
    (dateString: string): string;
  }

  const formatDate: FormatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0'); // Ensure 2 digits
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Transcriptions</h2>
      {transcriptions.length === 0 ? (
        <p className="text-gray-600">No transcriptions yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="py-3 px-4 text-left font-semibold text-sm border-b">ID</th>
                <th className="py-3 px-4 text-left font-semibold text-sm border-b">Audio URL</th>
                <th className="py-3 px-4 text-left font-semibold text-sm border-b">Transcription</th>
                <th className="py-3 px-4 text-left font-semibold text-sm border-b">Created</th>
              </tr>
            </thead>
            <tbody>
              {transcriptions.map((t) => (
                <tr key={t._id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b text-sm text-gray-800">{t._id}</td>
                  <td className="py-2 px-4 border-b text-sm text-blue-600 hover:underline">
                    <a href={t.audioUrl} target="_blank" rel="noopener noreferrer">
                      {t.audioUrl}
                    </a>
                  </td>
                  <td className="py-2 px-4 border-b text-sm text-gray-800">{t.transcription}</td>
                  <td className="py-2 px-4 border-b text-sm text-gray-800">
                    {formatDate(t.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TranscriptionList;