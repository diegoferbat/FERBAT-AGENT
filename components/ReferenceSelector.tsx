
import React from 'react';

interface ReferenceSelectorProps {
  label?: string;
  selected: number[];
  onChange: (selected: number[]) => void;
  count?: number;
  startAt?: number;
  compact?: boolean;
}

const ReferenceSelector: React.FC<ReferenceSelectorProps> = ({ label, selected, onChange, count = 6, startAt = 1, compact = false }) => {
  const toggle = (num: number) => {
    if (selected.includes(num)) {
      onChange(selected.filter(n => n !== num));
    } else {
      onChange([...selected, num].sort());
    }
  };

  const slots = Array.from({ length: count }, (_, i) => i + startAt);

  return (
    <div className={`${compact ? 'space-y-1' : 'space-y-2'}`}>
      {label && <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{label}</label>}
      <div className={`grid grid-cols-${slots.length > 3 ? '6' : '3'} gap-1.5`}>
        {slots.map(num => (
          <button
            key={num}
            onClick={() => toggle(num)}
            className={`flex items-center justify-center transition-all border ${
              compact ? 'py-1 text-[9px]' : 'py-2 text-xs'
            } font-bold rounded ${
              selected.includes(num)
                ? 'bg-amber-500 border-amber-500 text-zinc-950 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                : 'bg-zinc-950 border-zinc-800 text-zinc-600 hover:border-zinc-700 hover:text-zinc-400'
            }`}
          >
            {compact ? `R${num}` : `Ref ${num}`}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ReferenceSelector;
