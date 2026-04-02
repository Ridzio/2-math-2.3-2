import React, { useState, useRef, useEffect } from 'react';

export default function Task1() {
  const [connections, setConnections] = useState<{left: number, right: number}[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [selectedRight, setSelectedRight] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<{x1: number, y1: number, x2: number, y2: number, color: string}[]>([]);

  const colors = ['#ef4444', '#3b82f6', '#10b981'];

  const updateLines = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    
    const newLines = connections.map((conn, idx) => {
      const leftEl = leftRefs.current[conn.left];
      const rightEl = rightRefs.current[conn.right];
      if (!leftEl || !rightEl) return null;

      const leftRect = leftEl.getBoundingClientRect();
      const rightRect = rightEl.getBoundingClientRect();

      return {
        x1: leftRect.right - containerRect.left,
        y1: leftRect.top + leftRect.height / 2 - containerRect.top,
        x2: rightRect.left - containerRect.left,
        y2: rightRect.top + rightRect.height / 2 - containerRect.top,
        color: colors[idx % colors.length]
      };
    }).filter(Boolean) as any;

    setLines(newLines);
  };

  useEffect(() => {
    updateLines();
    window.addEventListener('resize', updateLines);
    return () => window.removeEventListener('resize', updateLines);
  }, [connections]);

  const handleLeftClick = (id: number) => {
    if (connections.find(c => c.left === id)) {
      setConnections(connections.filter(c => c.left !== id));
      return;
    }
    if (selectedRight !== null) {
      setConnections([...connections, { left: id, right: selectedRight }]);
      setSelectedRight(null);
    } else {
      setSelectedLeft(id === selectedLeft ? null : id);
    }
  };

  const handleRightClick = (id: number) => {
    if (connections.find(c => c.right === id)) {
      setConnections(connections.filter(c => c.right !== id));
      return;
    }
    if (selectedLeft !== null) {
      setConnections([...connections, { left: selectedLeft, right: id }]);
      setSelectedLeft(null);
    } else {
      setSelectedRight(id === selectedRight ? null : id);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative" ref={containerRef}>
      <h2 className="text-xl font-bold mb-8">1. Покажи, чем отличается каждая пара фигур.</h2>
      
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
        {lines.map((line, i) => (
          <line key={i} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke={line.color} strokeWidth="4" strokeLinecap="round" />
        ))}
      </svg>

      <div className="flex justify-between gap-16 relative z-20">
        {/* Left Column */}
        <div className="flex flex-col gap-6 w-1/2">
          {[
            { id: 0, content: <div className="flex items-center justify-center gap-6 w-full"><div className="w-20 h-20 bg-green-500 rounded-full"></div><div className="w-12 h-12 bg-green-500 rounded-full"></div></div> },
            { id: 1, content: <div className="flex items-center justify-center gap-6 w-full"><div className="w-20 h-20 bg-yellow-400"></div><div className="w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[80px] border-b-yellow-400"></div></div> },
            { id: 2, content: <div className="flex items-center justify-center gap-6 w-full"><div className="w-12 h-20 bg-blue-500"></div><div className="w-12 h-20 bg-orange-500"></div></div> },
          ].map((item) => {
            const isConnected = connections.some(c => c.left === item.id);
            const isSelected = selectedLeft === item.id;
            return (
              <div 
                key={item.id}
                ref={el => leftRefs.current[item.id] = el}
                onClick={() => handleLeftClick(item.id)}
                className={`flex items-center justify-between p-4 h-32 bg-gray-50 rounded-lg cursor-pointer transition-all border-2 ${isSelected ? 'border-purple-500 bg-purple-50' : isConnected ? 'border-gray-300' : 'border-transparent hover:border-gray-200'}`}
              >
                {item.content}
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'border-purple-500' : isConnected ? 'border-gray-400 bg-gray-200' : 'border-gray-300'}`}>
                  {isSelected && <div className="w-3 h-3 bg-purple-500 rounded-full"></div>}
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6 w-1/2">
          {[
            { id: 0, text: 'Отличаются цветом' },
            { id: 1, text: 'Отличаются размером' },
            { id: 2, text: 'Отличаются формой' },
          ].map((item) => {
            const isConnected = connections.some(c => c.right === item.id);
            const isSelected = selectedRight === item.id;
            return (
              <div 
                key={item.id}
                ref={el => rightRefs.current[item.id] = el}
                onClick={() => handleRightClick(item.id)}
                className={`flex items-center gap-4 p-4 h-32 bg-transparent cursor-pointer transition-all`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'border-purple-500' : isConnected ? 'border-gray-400 bg-gray-200' : 'border-gray-300'}`}>
                  {isSelected && <div className="w-3 h-3 bg-purple-500 rounded-full"></div>}
                </div>
                <span className="text-lg bg-gray-50 px-6 py-4 rounded-full border border-gray-100 w-full text-center hover:bg-gray-100 transition-colors">{item.text}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
