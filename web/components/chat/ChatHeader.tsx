'use client';

import { useCallback, useState } from 'react';
import { RandomLetterDialog } from '@/components/RandomLetterDialog';

interface ChatHeaderProps {
  onOpenSettings: () => void;
  onClearHistory: () => void;
}

export function ChatHeader({ onOpenSettings, onClearHistory }: ChatHeaderProps) {
  const [letter, setLetter] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleRandomLetter = useCallback(async () => {
    try {
      const res = await fetch('/api/random-letter', { cache: 'no-store' });
      if (!res.ok) throw new Error('Request failed');
      const data: { letter: string } = await res.json();
      setLetter(data.letter);
      setDialogOpen(true);
    } catch (err) {
      console.error('Failed to fetch random letter', err);
    }
  }, []);

  const closeDialog = useCallback(() => setDialogOpen(false), []);

  return (
    <>
      <header className="mb-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-lg font-semibold">OpenPoke 🌴</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50"
            onClick={handleRandomLetter}
          >
            Random Letter
          </button>
          <button
            className="rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50"
            onClick={onOpenSettings}
          >
            Settings
          </button>
          <button
            className="rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50"
            onClick={onClearHistory}
          >
            Clear
          </button>
        </div>
      </header>
      <RandomLetterDialog letter={letter} open={dialogOpen} onClose={closeDialog} />
    </>
  );
}
