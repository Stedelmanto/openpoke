'use client';

interface RandomLetterDialogProps {
  letter: string;
  open: boolean;
  onClose: () => void;
}

export function RandomLetterDialog({ letter, open, onClose }: RandomLetterDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-lg text-center">
        <p className="text-6xl font-bold text-gray-900">{letter}</p>
        <p className="mt-3 text-sm text-gray-500">Random Letter</p>
        <button
          className="mt-6 rounded-md border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
