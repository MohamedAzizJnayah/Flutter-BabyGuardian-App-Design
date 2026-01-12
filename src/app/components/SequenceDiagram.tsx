import React, { useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface SequenceDiagramProps {
  darkMode: boolean;
}

const sequences = [
  {
    id: 'data-flow',
    name: 'Flux de données complet',
    steps: [
      { actor: 'Bracelet', target: 'MQTT', message: 'Publish vitals', delay: 500 },
      { actor: 'MQTT', target: 'Sensor Service', message: 'Forward message', delay: 300 },
      { actor: 'Sensor Service', target: 'PostgreSQL', message: 'INSERT reading', delay: 400 },
      { actor: 'Sensor Service', target: 'Kafka', message: 'Produce event', delay: 300 },
      { actor: 'Kafka', target: 'Alert Service', message: 'Consume event', delay: 250 },
      { actor: 'Alert Service', target: 'Profile Service', message: 'Get baseline', delay: 300 },
      { actor: 'Alert Service', target: 'AI Service', message: 'POST /predict', delay: 500 },
      { actor: 'AI Service', target: 'Alert Service', message: 'Return prediction', delay: 400 },
      { actor: 'Alert Service', target: 'Kafka', message: 'Publish alert event', delay: 250 },
      { actor: 'Alert Service', target: 'PostgreSQL', message: 'INSERT alert', delay: 300 },
      { actor: 'Alert Service', target: 'Flutter', message: 'SSE push alert', delay: 200 }
    ]
  },
  {
    id: 'auth-flow',
    name: 'Flux d\'authentification',
    steps: [
      { actor: 'Flutter', target: 'Keycloak', message: 'Login request', delay: 400 },
      { actor: 'Keycloak', target: 'Flutter', message: 'Auth form', delay: 300 },
      { actor: 'Flutter', target: 'Keycloak', message: 'Credentials', delay: 500 },
      { actor: 'Keycloak', target: 'Keycloak', message: 'Verify credentials', delay: 600 },
      { actor: 'Keycloak', target: 'Flutter', message: 'JWT tokens', delay: 400 },
      { actor: 'Flutter', target: 'Gateway', message: 'API call + Bearer', delay: 300 },
      { actor: 'Gateway', target: 'Keycloak', message: 'Verify JWT', delay: 400 },
      { actor: 'Keycloak', target: 'Gateway', message: 'Token valid', delay: 300 },
      { actor: 'Gateway', target: 'Services', message: 'Forward request', delay: 200 }
    ]
  },
  {
    id: 'kafka-streaming',
    name: 'Event Streaming Kafka',
    steps: [
      { actor: 'Sensor Service', target: 'Kafka', message: 'Produce: sensor-readings', delay: 300 },
      { actor: 'Kafka', target: 'Alert Service', message: 'Consume topic', delay: 250 },
      { actor: 'Kafka', target: 'AI Service', message: 'Stream analytics', delay: 250 },
      { actor: 'AI Service', target: 'Kafka', message: 'Produce: predictions', delay: 300 },
      { actor: 'Alert Service', target: 'Kafka', message: 'Produce: alerts', delay: 300 },
      { actor: 'Kafka', target: 'Profile Service', message: 'Consume: user events', delay: 250 }
    ]
  }
];

export function SequenceDiagram({ darkMode }: SequenceDiagramProps) {
  const [selectedSequence, setSelectedSequence] = useState(sequences[0]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  React.useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentStep < selectedSequence.steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsPlaying(false);
      }
    }, selectedSequence.steps[currentStep]?.delay / speed || 500);

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, selectedSequence, speed]);

  const handlePlay = () => {
    if (currentStep >= selectedSequence.steps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const actors = Array.from(new Set(
    selectedSequence.steps.flatMap(s => [s.actor, s.target])
  ));

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <h2 className="font-semibold text-white">Diagrammes de Séquence</h2>
        <p className="text-sm text-indigo-100">Visualisation animée des interactions</p>
      </div>

      <div className="p-6">
        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2">
            {sequences.map(seq => (
              <button
                key={seq.id}
                onClick={() => {
                  setSelectedSequence(seq);
                  setCurrentStep(0);
                  setIsPlaying(false);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedSequence.id === seq.id
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : darkMode 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {seq.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Vitesse: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24"
            />
            
            <button
              onClick={handleReset}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title="Réinitialiser"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={isPlaying ? () => setIsPlaying(false) : handlePlay}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Jouer
                </>
              )}
            </button>
          </div>
        </div>

        {/* Sequence Diagram */}
        <div className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-lg p-8 min-h-[600px]`}>
          <div className="relative">
            {/* Actors */}
            <div className="flex justify-between mb-12">
              {actors.map((actor, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900 border-2 border-gray-300'
                  } shadow-md`}>
                    {actor}
                  </div>
                  <div className={`w-0.5 h-[500px] mt-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`}></div>
                </div>
              ))}
            </div>

            {/* Messages */}
            <div className="absolute top-20 left-0 right-0">
              {selectedSequence.steps.map((step, idx) => {
                if (idx > currentStep) return null;

                const fromIdx = actors.indexOf(step.actor);
                const toIdx = actors.indexOf(step.target);
                const left = Math.min(fromIdx, toIdx) * (100 / (actors.length - 1));
                const width = Math.abs(toIdx - fromIdx) * (100 / (actors.length - 1));
                const direction = fromIdx < toIdx ? 'right' : 'left';

                return (
                  <div
                    key={idx}
                    className="absolute transition-all duration-500 ease-out"
                    style={{ 
                      top: `${idx * 60}px`,
                      left: `${left}%`,
                      width: `${width}%`,
                      opacity: idx === currentStep ? 1 : 0.5
                    }}
                  >
                    <div className="relative">
                      <div className={`h-0.5 ${idx === currentStep ? 'bg-indigo-500' : darkMode ? 'bg-gray-600' : 'bg-gray-400'}`}>
                        <div 
                          className={`absolute ${direction === 'right' ? 'right-0' : 'left-0'} top-1/2 transform -translate-y-1/2`}
                          style={{
                            width: 0,
                            height: 0,
                            borderTop: '6px solid transparent',
                            borderBottom: '6px solid transparent',
                            [direction === 'right' ? 'borderLeft' : 'borderRight']: `10px solid ${idx === currentStep ? '#6366f1' : darkMode ? '#4b5563' : '#9ca3af'}`
                          }}
                        ></div>
                      </div>
                      <div className={`absolute top-2 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded text-xs whitespace-nowrap ${
                        darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700 border border-gray-200'
                      } shadow-sm`}>
                        {step.message}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress */}
          <div className="mt-8">
            <div className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Étape {currentStep + 1} / {selectedSequence.steps.length}
            </div>
            <div className={`w-full h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / selectedSequence.steps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}