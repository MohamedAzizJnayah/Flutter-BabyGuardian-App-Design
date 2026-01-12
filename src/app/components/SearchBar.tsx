import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  darkMode: boolean;
}

export function SearchBar({ value, onChange, darkMode }: SearchBarProps) {
  return (
    <div className="flex-1 relative">
      <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
      <input
        type="text"
        placeholder="Rechercher un composant..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm transition-colors ${
          darkMode 
            ? 'bg-gray-700 text-white border-gray-600 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50' 
            : 'bg-white text-gray-900 border-gray-300 placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50'
        } border outline-none`}
      />
    </div>
  );
}
