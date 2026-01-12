import React from 'react';
import { Filter } from 'lucide-react';

interface LayerFilterProps {
  selectedLayers: string[];
  onToggleLayer: (layer: string) => void;
  darkMode: boolean;
}

const layers = [
  { id: 'iot', name: 'IoT', color: 'bg-blue-500' },
  { id: 'infra', name: 'Infrastructure', color: 'bg-purple-500' },
  { id: 'backend', name: 'Backend', color: 'bg-green-500' },
  { id: 'ai', name: 'IA', color: 'bg-orange-500' },
  { id: 'client', name: 'Client', color: 'bg-pink-500' }
];

export function LayerFilter({ selectedLayers, onToggleLayer, darkMode }: LayerFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <Filter className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
      <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Filtres:</span>
      <div className="flex gap-2">
        {layers.map(layer => (
          <button
            key={layer.id}
            onClick={() => onToggleLayer(layer.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedLayers.includes(layer.id)
                ? `${layer.color} text-white shadow-md scale-105`
                : darkMode 
                  ? 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
            }`}
          >
            {layer.name}
          </button>
        ))}
      </div>
    </div>
  );
}
