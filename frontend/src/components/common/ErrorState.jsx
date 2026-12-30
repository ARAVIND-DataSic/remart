import { AlertCircle, RotateCcw } from 'lucide-react';
export default function ErrorState({ message = 'We could not load this information.', onRetry }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-red-50 px-5 py-8 text-center">
      <AlertCircle className="mx-auto text-red-500" />
      <p className="mt-3 text-sm font-semibold text-red-700">{message}</p>
      {onRetry && <button onClick={onRetry} className="mx-auto mt-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-red-700 shadow-sm"><RotateCcw size={15} /> Try again</button>}
    </div>
  );
}
