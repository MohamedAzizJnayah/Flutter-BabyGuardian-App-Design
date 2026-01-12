import React from 'react';
import { X, ArrowRight } from 'lucide-react';

interface InteractionFlowProps {
  flowType: string;
  onClose: () => void;
  darkMode: boolean;
}

const flows: Record<string, any> = {
  'data-ingestion': {
    title: 'Flux d\'ingestion des données IoT',
    steps: [
      { component: 'Bracelet ESP32', action: 'Collecte des mesures (T°, SpO₂, FC, mouvement)', color: 'blue' },
      { component: 'Bracelet ESP32', action: 'Sérialisation JSON + Publication MQTT', color: 'blue' },
      { component: 'HiveMQ Broker', action: 'Réception sur topic iot/vitals/{deviceId}', color: 'purple' },
      { component: 'Sensor Service', action: 'Subscribe MQTT + Parsing JSON', color: 'green' },
      { component: 'Sensor Service', action: 'Validation & Normalisation', color: 'green' },
      { component: 'PostgreSQL', action: 'INSERT dans sensor_readings', color: 'purple' },
      { component: 'Alert Service', action: 'Notification événement (Spring Events)', color: 'green' }
    ]
  },
  'alert-generation': {
    title: 'Flux de génération d\'alertes',
    steps: [
      { component: 'Alert Service', action: 'Réception nouvelle mesure', color: 'green' },
      { component: 'Profile Service', action: 'Récupération baseline personnalisée', color: 'green' },
      { component: 'Alert Service', action: 'Analyse: seuils, tendances, contexte', color: 'green' },
      { component: 'AI Service', action: 'POST /predict → score + risques', color: 'orange' },
      { component: 'AI Service', action: 'POST /explain → justification', color: 'orange' },
      { component: 'Alert Service', action: 'Création alerte avec explication', color: 'green' },
      { component: 'PostgreSQL', action: 'INSERT dans alerts', color: 'purple' },
      { component: 'Flutter App', action: 'Push temps réel via SSE/WebSocket', color: 'pink' }
    ]
  },
  'authentication': {
    title: 'Flux d\'authentification (OAuth2 OIDC)',
    steps: [
      { component: 'Flutter App', action: 'Demande de connexion (Login)', color: 'pink' },
      { component: 'Keycloak', action: 'Affichage formulaire auth', color: 'purple' },
      { component: 'Keycloak', action: 'Vérification credentials', color: 'purple' },
      { component: 'Keycloak', action: 'Génération JWT (access_token + refresh_token)', color: 'purple' },
      { component: 'Flutter App', action: 'Stockage token sécurisé', color: 'pink' },
      { component: 'API Gateway', action: 'Requête API avec Bearer token', color: 'green' },
      { component: 'Keycloak', action: 'Vérification signature JWT', color: 'purple' },
      { component: 'API Gateway', action: 'Validation rôles (RBAC)', color: 'green' },
      { component: 'Microservices', action: 'Traitement requête autorisée', color: 'green' }
    ]
  },
  'chatbot': {
    title: 'Flux du Chatbot RAG',
    steps: [
      { component: 'Flutter App', action: 'Utilisateur pose une question', color: 'pink' },
      { component: 'API Gateway', action: 'POST /api/ai/chat (avec JWT)', color: 'green' },
      { component: 'AI Service', action: 'Extraction contexte conversation', color: 'orange' },
      { component: 'AI Service', action: 'Recherche dans base de connaissances (RAG)', color: 'orange' },
      { component: 'AI Service', action: 'Retrieval: documents pertinents', color: 'orange' },
      { component: 'AI Service', action: 'Generation: réponse contextualisée', color: 'orange' },
      { component: 'AI Service', action: 'Ajout disclaimer "non médical"', color: 'orange' },
      { component: 'Flutter App', action: 'Affichage réponse dans chat', color: 'pink' }
    ]
  }
};

export function InteractionFlow({ flowType, onClose, darkMode }: InteractionFlowProps) {
  const flow = flows[flowType];
  
  if (!flow) return null;

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    pink: 'bg-pink-500'
  };

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border overflow-hidden`}>
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4 flex items-center justify-between">
        <h3 className="font-semibold text-white">{flow.title}</h3>
        <button 
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {flow.steps.map((step: any, idx: number) => (
            <div key={idx} className="flex items-start gap-4">
              {/* Step Number */}
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 rounded-full ${colorMap[step.color]} text-white flex items-center justify-center text-sm font-semibold`}>
                  {idx + 1}
                </div>
              </div>
              
              {/* Step Content */}
              <div className="flex-1">
                <div className={`rounded-lg p-4 border-l-4 ${
                  darkMode ? 'bg-gray-900' : 'bg-gray-50'
                }`} style={{ borderColor: colorMap[step.color].replace('bg-', '#') }}>
                  <div className={`font-semibold text-sm mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.component}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{step.action}</div>
                </div>
              </div>
              
              {/* Arrow */}
              {idx < flow.steps.length - 1 && (
                <div className={`flex-shrink-0 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}