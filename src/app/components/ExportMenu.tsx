import React, { useRef } from 'react';
import { Download, Image, FileText, Code } from 'lucide-react';

interface ExportMenuProps {
  onClose: () => void;
  darkMode: boolean;
}

export function ExportMenu({ onClose, darkMode }: ExportMenuProps) {
  const exportOptions = [
    { id: 'png', name: 'Exporter en PNG', icon: <Image className="w-4 h-4" />, format: 'image/png' },
    { id: 'svg', name: 'Exporter en SVG', icon: <Code className="w-4 h-4" />, format: 'image/svg+xml' },
    { id: 'pdf', name: 'Exporter en PDF', icon: <FileText className="w-4 h-4" />, format: 'application/pdf' }
  ];

  const handleExport = (format: string) => {
    // Simulation d'export - dans une vraie application, on utiliserait html2canvas ou similaire
    alert(`Export en ${format} - Fonctionnalité à implémenter avec html2canvas ou jsPDF`);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      ></div>
      
      {/* Menu */}
      <div className={`absolute right-0 mt-2 w-56 rounded-lg shadow-xl border z-50 ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="p-2">
          {exportOptions.map(option => (
            <button
              key={option.id}
              onClick={() => handleExport(option.format)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                darkMode 
                  ? 'text-gray-300 hover:bg-gray-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {option.icon}
              {option.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
