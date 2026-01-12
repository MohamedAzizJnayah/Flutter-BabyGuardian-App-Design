import React from 'react';
import { Calendar, CheckCircle, Circle, Clock } from 'lucide-react';

interface ProjectTimelineProps {
  darkMode: boolean;
}

const phases = [
  {
    phase: 'Phase 1: Analyse et Conception',
    period: 'Septembre - Octobre 2025',
    status: 'completed',
    milestones: [
      { task: 'Étude de l\'existant et problématique', date: 'Semaine 1-2', completed: true },
      { task: 'Définition des besoins (BF, BNF)', date: 'Semaine 3', completed: true },
      { task: 'Architecture globale et choix technologiques', date: 'Semaine 4-5', completed: true },
      { task: 'Modélisation base de données (ERD)', date: 'Semaine 6', completed: true },
      { task: 'Conception microservices', date: 'Semaine 7-8', completed: true }
    ]
  },
  {
    phase: 'Phase 2: Développement IoT',
    period: 'Octobre - Novembre 2025',
    status: 'completed',
    milestones: [
      { task: 'Prototypage bracelet (ESP32 + capteurs)', date: 'Semaine 9-10', completed: true },
      { task: 'Intégration MQTT et publication données', date: 'Semaine 11', completed: true },
      { task: 'Tests capteurs et calibration', date: 'Semaine 12', completed: true },
      { task: 'Optimisation batterie et fiabilité', date: 'Semaine 13', completed: true }
    ]
  },
  {
    phase: 'Phase 3: Backend et Infrastructure',
    period: 'Novembre - Décembre 2025',
    status: 'completed',
    milestones: [
      { task: 'Mise en place PostgreSQL et HiveMQ', date: 'Semaine 14', completed: true },
      { task: 'Développement Sensor Service', date: 'Semaine 15-16', completed: true },
      { task: 'Développement Alert Service', date: 'Semaine 17', completed: true },
      { task: 'Développement Profile Service', date: 'Semaine 18', completed: true },
      { task: 'Intégration Keycloak (OAuth2/OIDC)', date: 'Semaine 19', completed: true },
      { task: 'Configuration Vault (secrets)', date: 'Semaine 20', completed: true },
      { task: 'API Gateway et routage', date: 'Semaine 21', completed: true }
    ]
  },
  {
    phase: 'Phase 4: Intelligence Artificielle',
    period: 'Décembre 2025',
    status: 'completed',
    milestones: [
      { task: 'Microservice Flask IA', date: 'Semaine 22', completed: true },
      { task: 'Modèle de prédiction (MVP)', date: 'Semaine 23', completed: true },
      { task: 'Endpoint /predict et /explain', date: 'Semaine 24', completed: true },
      { task: 'Chatbot RAG + base de connaissances', date: 'Semaine 25', completed: true }
    ]
  },
  {
    phase: 'Phase 5: Application Mobile',
    period: 'Janvier 2026',
    status: 'in-progress',
    milestones: [
      { task: 'Setup Flutter et architecture Bloc', date: 'Semaine 26', completed: true },
      { task: 'Authentification Keycloak (OIDC)', date: 'Semaine 27', completed: true },
      { task: 'Dashboard temps réel (SSE)', date: 'Semaine 28', completed: true },
      { task: 'Écrans historique et alertes', date: 'Semaine 29', completed: false },
      { task: 'Intégration chatbot', date: 'Semaine 30', completed: false },
      { task: 'Tests et optimisations UI/UX', date: 'Semaine 31', completed: false }
    ]
  },
  {
    phase: 'Phase 6: Tests et Déploiement',
    period: 'Février 2026',
    status: 'planned',
    milestones: [
      { task: 'Tests unitaires et intégration', date: 'Semaine 32', completed: false },
      { task: 'Tests end-to-end', date: 'Semaine 33', completed: false },
      { task: 'Dockerisation complète', date: 'Semaine 34', completed: false },
      { task: 'Validation scénarios utilisateur', date: 'Semaine 35', completed: false }
    ]
  },
  {
    phase: 'Phase 7: Documentation et Soutenance',
    period: 'Mars - Avril 2026',
    status: 'planned',
    milestones: [
      { task: 'Rédaction rapport PFA', date: 'Semaine 36-38', completed: false },
      { task: 'Préparation présentation', date: 'Semaine 39', completed: false },
      { task: 'Répétition soutenance', date: 'Semaine 40', completed: false },
      { task: 'Soutenance finale', date: 'Avril 2026', completed: false }
    ]
  }
];

export function ProjectTimeline({ darkMode }: ProjectTimelineProps) {
  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
        <h2 className="font-semibold text-white">Timeline du Projet</h2>
        <p className="text-sm text-green-100">Planification et suivi d'avancement - Année universitaire 2025-2026</p>
      </div>

      <div className="p-6">
        {/* Progress Overview */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-green-900/30' : 'bg-green-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className={`text-sm font-semibold ${darkMode ? 'text-green-300' : 'text-green-900'}`}>
                Terminé
              </span>
            </div>
            <div className={`text-2xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              4 phases
            </div>
          </div>

          <div className={`p-4 rounded-lg ${darkMode ? 'bg-blue-900/30' : 'bg-blue-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className={`text-sm font-semibold ${darkMode ? 'text-blue-300' : 'text-blue-900'}`}>
                En cours
              </span>
            </div>
            <div className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              1 phase
            </div>
          </div>

          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Circle className="w-5 h-5 text-gray-600" />
              <span className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
                Planifié
              </span>
            </div>
            <div className={`text-2xl font-bold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              2 phases
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

          <div className="space-y-8">
            {phases.map((phase, idx) => (
              <div key={idx} className="relative">
                {/* Phase Marker */}
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      phase.status === 'completed'
                        ? 'bg-green-600'
                        : phase.status === 'in-progress'
                        ? 'bg-blue-600'
                        : darkMode
                        ? 'bg-gray-700'
                        : 'bg-gray-300'
                    }`}>
                      {phase.status === 'completed' ? (
                        <CheckCircle className="w-6 h-6 text-white" />
                      ) : phase.status === 'in-progress' ? (
                        <Clock className="w-6 h-6 text-white" />
                      ) : (
                        <Circle className="w-6 h-6 text-white" />
                      )}
                    </div>
                  </div>

                  {/* Phase Content */}
                  <div className="flex-1 pb-8">
                    <div className={`rounded-lg border ${
                      phase.status === 'completed'
                        ? 'border-green-500 bg-green-500/5'
                        : phase.status === 'in-progress'
                        ? 'border-blue-500 bg-blue-500/5'
                        : darkMode
                        ? 'border-gray-700 bg-gray-900'
                        : 'border-gray-300 bg-gray-50'
                    } p-4`}>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {phase.phase}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          {phase.period}
                        </div>
                      </div>

                      {/* Milestones */}
                      <div className="space-y-2">
                        {phase.milestones.map((milestone, mIdx) => (
                          <div
                            key={mIdx}
                            className={`flex items-start gap-3 p-2 rounded ${
                              milestone.completed
                                ? darkMode
                                  ? 'bg-green-900/20'
                                  : 'bg-green-50'
                                : ''
                            }`}
                          >
                            <div className="flex-shrink-0 mt-0.5">
                              {milestone.completed ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <Circle className={`w-4 h-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className={`text-sm ${
                                milestone.completed
                                  ? darkMode
                                    ? 'text-green-300'
                                    : 'text-green-900'
                                  : darkMode
                                  ? 'text-gray-300'
                                  : 'text-gray-700'
                              } ${milestone.completed ? 'font-medium' : ''}`}>
                                {milestone.task}
                              </div>
                              <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-0.5`}>
                                {milestone.date}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className={`flex items-center justify-between text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          <span>Avancement</span>
                          <span>
                            {Math.round((phase.milestones.filter(m => m.completed).length / phase.milestones.length) * 100)}%
                          </span>
                        </div>
                        <div className={`w-full h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                          <div
                            className={`h-full rounded-full transition-all ${
                              phase.status === 'completed'
                                ? 'bg-green-600'
                                : phase.status === 'in-progress'
                                ? 'bg-blue-600'
                                : 'bg-gray-400'
                            }`}
                            style={{
                              width: `${(phase.milestones.filter(m => m.completed).length / phase.milestones.length) * 100}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
