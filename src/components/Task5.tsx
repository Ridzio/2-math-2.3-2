import React, { useState } from 'react';

type Shape = { id: string, type: 'circle' | 'triangle', color: string, size: 'big' | 'small' };

const initialShapes: Shape[] = [
  { id: 's1', type: 'circle', color: 'bg-green-500', size: 'big' },
  { id: 's2', type: 'circle', color: 'bg-green-500', size: 'small' },
  { id: 's3', type: 'triangle', color: 'border-b-green-500', size: 'big' },
  { id: 's4', type: 'circle', color: 'bg-blue-600', size: 'big' },
];

export default function Task5() {
  const [shapes, setShapes] = useState<Shape[]>(initialShapes);
  const [zones, setZones] = useState<{ [key: string]: Shape[] }>({
    'shape': [],
    'color': [],
    'size': []
  });

  const handleDragStart = (e: React.DragEvent, shapeId: string, sourceZone: string) => {
    e.dataTransfer.setData('shapeId', shapeId);
    e.dataTransfer.setData('sourceZone', sourceZone);
  };

  const handleDrop = (e: React.DragEvent, targetZone: string) => {
    e.preventDefault();
    const shapeId = e.dataTransfer.getData('shapeId');
    const sourceZone = e.dataTransfer.getData('sourceZone');

    if (sourceZone === targetZone) return;

    let shapeToMove: Shape | undefined;

    if (sourceZone === 'pool') {
      shapeToMove = shapes.find(s => s.id === shapeId);
      if (shapeToMove) {
        setShapes(shapes.filter(s => s.id !== shapeId));
      }
    } else {
      shapeToMove = zones[sourceZone].find(s => s.id === shapeId);
      if (shapeToMove) {
        setZones({
          ...zones,
          [sourceZone]: zones[sourceZone].filter(s => s.id !== shapeId)
        });
      }
    }

    if (shapeToMove) {
      if (targetZone === 'pool') {
        setShapes([...shapes, shapeToMove]);
      } else {
        setZones(prev => ({
          ...prev,
          [targetZone]: [...prev[targetZone], shapeToMove!]
        }));
      }
    }
  };

  const renderShape = (s: Shape) => {
    if (s.type === 'circle') {
      return <div className={`${s.size === 'big' ? 'w-20 h-20' : 'w-10 h-10'} rounded-full ${s.color}`}></div>;
    } else {
      return <div className={`w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[80px] ${s.color}`}></div>;
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-8">5. Найди фигуры, которые отличаются от всех остальных:</h2>
      
      {/* Pool */}
      <div 
        className="flex gap-6 mb-12 min-h-[120px] p-4 border-b border-gray-200"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => handleDrop(e, 'pool')}
      >
        {shapes.map(s => (
          <div 
            key={s.id} 
            draggable 
            onDragStart={(e) => handleDragStart(e, s.id, 'pool')}
            className="w-28 h-28 bg-gray-100 flex items-center justify-center cursor-move rounded shadow-sm hover:shadow-md transition-shadow border border-gray-200"
          >
            {renderShape(s)}
          </div>
        ))}
        {shapes.length === 0 && <span className="text-gray-400 my-auto mx-auto">Все фигуры распределены</span>}
      </div>

      {/* Drop Zones */}
      <div className="grid grid-cols-3 gap-8">
        {[
          { id: 'shape', label: 'Отличается формой' },
          { id: 'color', label: 'Отличается цветом' },
          { id: 'size', label: 'Отличается размером' }
        ].map(zone => (
          <div key={zone.id}>
            <h3 className="text-base font-medium text-gray-700 mb-3">{zone.label}</h3>
            <div 
              className="h-48 bg-gray-100 rounded-lg border-2 border-transparent hover:border-purple-300 transition-colors flex flex-wrap gap-2 p-4 shadow-inner"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, zone.id)}
            >
              {zones[zone.id].map(s => (
                <div 
                  key={s.id} 
                  draggable 
                  onDragStart={(e) => handleDragStart(e, s.id, zone.id)}
                  className="w-28 h-28 bg-white flex items-center justify-center cursor-move rounded shadow-sm border border-gray-200"
                >
                  {renderShape(s)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
