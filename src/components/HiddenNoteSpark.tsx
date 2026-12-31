import React from 'react';
import { Sparkles } from 'lucide-react';
import { HIDDEN_NOTES } from '../data/content';

interface HiddenNoteSparkProps {
  noteId: string;
  discoveredIds: string[];
  onDiscover: (id: string, message: string, label: string) => void;
  className?: string;
}

export const HiddenNoteSpark: React.FC<HiddenNoteSparkProps> = ({
  noteId,
  discoveredIds,
  onDiscover,
  className = '',
}) => {
  const note = HIDDEN_NOTES.find((n) => n.id === noteId);
  if (!note) return null;
  const isFound = discoveredIds.includes(note.id);

  return (
    <button
      type="button"
      onClick={() => onDiscover(note.id, note.message, note.locationLabel)}
      aria-label={`Discover secret love note: ${note.locationLabel}`}
      title={isFound ? `Found: ${note.message}` : 'Tap hidden starlight note ✨'}
      className={`group inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-all duration-300 ${
        isFound
          ? 'border-[#edd196]/50 bg-[#edd196]/15 text-[#f5e2ba]'
          : 'border-[#f7b2cb]/25 bg-[#1c0c18]/65 text-[#f7b2cb]/80 hover:border-[#f7b2cb]/60 hover:bg-[#f7b2cb]/15 hover:text-[#fff5f8]'
      } ${className}`}
    >
      <Sparkles className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12 ${isFound ? 'text-[#edd196]' : 'text-[#f7b2cb]'}`} />
      <span className="font-sans tracking-wide">
        {isFound ? 'Mil Gaya ❤️' : 'Chhupa Note ✨'}
      </span>
    </button>
  );
};
