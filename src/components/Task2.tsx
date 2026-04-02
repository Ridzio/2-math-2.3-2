import React, { useState } from 'react';

export default function Task2() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (val: string) => {
    setSelected(prev => prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-8">2. Чем отличаются эти фигуры?</h2>
      <div className="flex items-end gap-12 mb-10 ml-4">
        <div className="w-40 h-40 bg-yellow-400 rounded-full"></div>
        <div className="w-0 h-0 border-l-[48px] border-l-transparent border-r-[48px] border-r-transparent border-b-[96px] border-b-yellow-400"></div>
      </div>
      <div className="space-y-4">
        {['Размером', 'Формой', 'Цветом'].map(opt => (
          <label key={opt} className="flex items-center gap-4 cursor-pointer w-fit">
            <input 
              type="checkbox" 
              className="w-6 h-6 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer" 
              checked={selected.includes(opt)} 
              onChange={() => toggle(opt)} 
            />
            <span className="text-lg border border-gray-200 px-6 py-3 rounded-md min-w-[140px] text-center hover:bg-gray-50 transition-colors">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
