import React, { useState } from 'react';
import { Eraser } from 'lucide-react';

export default function Task3() {
  const [colors, setColors] = useState<string[]>(['#f3f4f6', '#f3f4f6', '#f3f4f6']);
  const [activeTool, setActiveTool] = useState<string>('#f472b6'); // pink

  const handleColor = (index: number) => {
    const newColors = [...colors];
    newColors[index] = activeTool === 'eraser' ? '#f3f4f6' : activeTool;
    setColors(newColors);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-8 leading-relaxed">
        3. Раскрась фигуры так, чтобы фигуры одинакового размера были разного цвета, а разного размера — одинакового цвета.
      </h2>
      
      <div className="flex gap-12 items-center">
        {/* Palette */}
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => setActiveTool('#f472b6')} 
            className={`w-12 h-12 rounded-full bg-pink-400 transition-all ${activeTool === '#f472b6' ? 'ring-4 ring-purple-300 scale-110' : 'hover:scale-105'}`}
          ></button>
          <button 
            onClick={() => setActiveTool('#ef4444')} 
            className={`w-12 h-12 rounded-full bg-red-500 transition-all ${activeTool === '#ef4444' ? 'ring-4 ring-purple-300 scale-110' : 'hover:scale-105'}`}
          ></button>
          <button 
            onClick={() => setActiveTool('eraser')} 
            className={`w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white transition-all ${activeTool === 'eraser' ? 'ring-4 ring-purple-300 scale-110' : 'hover:scale-105'}`}
          >
            <Eraser size={24} />
          </button>
        </div>

        {/* Shapes */}
        <div className="flex items-end gap-16 pb-4 ml-8">
          <div 
            onClick={() => handleColor(0)} 
            className="w-40 h-40 border border-gray-400 cursor-pointer transition-colors shadow-sm" 
            style={{ backgroundColor: colors[0] }}
          ></div>
          <div 
            onClick={() => handleColor(1)} 
            className="w-24 h-24 border border-gray-400 cursor-pointer transition-colors shadow-sm" 
            style={{ backgroundColor: colors[1] }}
          ></div>
          <div 
            onClick={() => handleColor(2)} 
            className="w-40 h-40 border border-gray-400 cursor-pointer transition-colors shadow-sm" 
            style={{ backgroundColor: colors[2] }}
          ></div>
        </div>
      </div>
    </div>
  );
}
