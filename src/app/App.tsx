import React, { useState } from 'react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { ComponentDetails } from './components/ComponentDetails';
import { InteractionFlow } from './components/InteractionFlow';
import { SequenceDiagram } from './components/SequenceDiagram';
import { MetricsPanel } from './components/MetricsPanel';
import { LayerFilter } from './components/LayerFilter';
import { ExportMenu } from './components/ExportMenu';
import { SearchBar } from './components/SearchBar';
import { DockerDiagram } from './components/DockerDiagram';
import { DatabaseERD } from './components/DatabaseERD';
import { TechnologyComparison } from './components/TechnologyComparison';
import { ProjectTimeline } from './components/ProjectTimeline';
import { PerformanceCharts } from './components/PerformanceCharts';
import { TutorialGuide } from './components/TutorialGuide';
import { TechnicalGlossary } from './components/TechnicalGlossary';
import { Download, Layers, Activity, Search, Moon, Sun, Maximize2, BookOpen, Database, Container, BarChart3, Clock, BookText } from 'lucide-react';

export default function App() {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [selectedFlow, setSelectedFlow] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'architecture' | 'sequence' | 'metrics' | 'docker' | 'database' | 'comparison' | 'timeline' | 'charts' | 'glossary'>('architecture');
  const [selectedLayers, setSelectedLayers] = useState<string[]>(['iot', 'infra', 'backend', 'ai', 'client']);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  const toggleLayer = (layer: string) => {
    setSelectedLayers(prev => 
      prev.includes(layer) 
        ? prev.filter(l => l !== layer)
        : [...prev, layer]
    );
  };

  const views = [
    { id: 'architecture', name: 'Architecture', icon: <Layers className="w-4 h-4" /> },
    { id: 'sequence', name: 'Séquences', icon: <Activity className="w-4 h-4" /> },
    { id: 'docker', name: 'Docker', icon: <Container className="w-4 h-4" /> },
    { id: 'database', name: 'Base de données', icon: <Database className="w-4 h-4" /> },
    { id: 'charts', name: 'Performance', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'metrics', name: 'Métriques', icon: <Activity className="w-4 h-4" /> },
    { id: 'timeline', name: 'Timeline', icon: <Clock className="w-4 h-4" /> },
    { id: 'comparison', name: 'Technologies', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'glossary', name: 'Glossaire', icon: <BookText className="w-4 h-4" /> }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'}`}>
      {/* Tutorial Overlay */}
      {showTutorial && (
        <TutorialGuide 
          onClose={() => setShowTutorial(false)}
          darkMode={darkMode}
        />
      )}

      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} shadow-sm border-b sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className={`font-bold ${darkMode ? 'text-blue-400' : 'text-blue-900'}`}>BabyGuardian</h1>
                <p className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>Architecture Système - Composants & Interactions</p>
              </div>
              
              <button
                onClick={() => setShowTutorial(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 ${
                  darkMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                <BookOpen className="w-3 h-3" />
                Guide
              </button>
            </div>
            
            {/* View Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto">
              {views.map(view => (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id as any)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    activeView === view.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {view.icon}
                    {view.name}
                  </span>
                </button>
              ))}
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                title={darkMode ? 'Mode clair' : 'Mode sombre'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                title="Plein écran"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Exporter
                </button>
                {showExportMenu && (
                  <ExportMenu 
                    onClose={() => setShowExportMenu(false)} 
                    darkMode={darkMode}
                  />
                )}
              </div>
              
              <div className="text-right">
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Projet de Fin d'Année</p>
                <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Mohamed Aziz Jnayah - 2025/2026</p>
              </div>
            </div>
          </div>
          
          {/* Search and Filters */}
          {(activeView === 'architecture' || activeView === 'docker') && (
            <div className="mt-4 flex items-center gap-4">
              <SearchBar 
                value={searchQuery}
                onChange={setSearchQuery}
                darkMode={darkMode}
              />
              <LayerFilter 
                selectedLayers={selectedLayers}
                onToggleLayer={toggleLayer}
                darkMode={darkMode}
              />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className={`max-w-7xl mx-auto px-6 py-8 ${isFullscreen ? 'max-w-full' : ''}`}>
        {activeView === 'architecture' && (
          <div className={`grid grid-cols-1 ${isFullscreen ? 'lg:grid-cols-1' : 'lg:grid-cols-3'} gap-6`}>
            {/* Architecture Diagram - Main Section */}
            <div className={isFullscreen ? 'lg:col-span-1' : 'lg:col-span-2'}>
              <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border overflow-hidden`}>
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                  <h2 className="font-semibold text-white">Diagramme d'Architecture</h2>
                  <p className="text-sm text-blue-100">Cliquez sur les composants pour voir les détails</p>
                </div>
                <div className="p-6">
                  <ArchitectureDiagram 
                    onSelectComponent={setSelectedComponent}
                    onSelectFlow={setSelectedFlow}
                    selectedComponent={selectedComponent}
                    selectedLayers={selectedLayers}
                    searchQuery={searchQuery}
                    darkMode={darkMode}
                  />
                </div>
              </div>

              {/* Interaction Flow */}
              {selectedFlow && (
                <div className="mt-6">
                  <InteractionFlow 
                    flowType={selectedFlow} 
                    onClose={() => setSelectedFlow(null)}
                    darkMode={darkMode}
                  />
                </div>
              )}
            </div>

            {/* Component Details - Side Panel */}
            {!isFullscreen && (
              <div className="lg:col-span-1">
                <ComponentDetails 
                  componentId={selectedComponent}
                  onClose={() => setSelectedComponent(null)}
                  darkMode={darkMode}
                />

                {/* Legend */}
                <div className={`mt-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border p-6`}>
                  <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Légende</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Couche IoT</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-lg"></div>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Backend Services</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-lg"></div>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Infrastructure</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-lg"></div>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>IA / ML</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-pink-500 rounded-lg"></div>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Application Client</span>
                    </div>
                    <div className="border-t pt-3 mt-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-0.5 bg-gray-400"></div>
                        <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Flux de données</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {activeView === 'sequence' && (
          <SequenceDiagram darkMode={darkMode} />
        )}
        
        {activeView === 'metrics' && (
          <MetricsPanel darkMode={darkMode} />
        )}
        
        {activeView === 'docker' && (
          <DockerDiagram 
            darkMode={darkMode}
            searchQuery={searchQuery}
            selectedLayers={selectedLayers}
          />
        )}
        
        {activeView === 'database' && (
          <DatabaseERD darkMode={darkMode} />
        )}
        
        {activeView === 'comparison' && (
          <TechnologyComparison darkMode={darkMode} />
        )}
        
        {activeView === 'timeline' && (
          <ProjectTimeline darkMode={darkMode} />
        )}
        
        {activeView === 'charts' && (
          <PerformanceCharts darkMode={darkMode} />
        )}
        
        {activeView === 'glossary' && (
          <TechnicalGlossary darkMode={darkMode} />
        )}
      </main>
    </div>
  );
}