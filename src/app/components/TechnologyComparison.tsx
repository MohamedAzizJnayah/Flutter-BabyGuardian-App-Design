import React from 'react';
import { Check, X, AlertCircle } from 'lucide-react';

interface TechnologyComparisonProps {
  darkMode: boolean;
}

const comparisons = [
  {
    category: 'Protocole de messagerie IoT',
    choices: [
      {
        name: 'MQTT',
        selected: true,
        pros: ['Léger et efficace', 'QoS configurable', 'Support natif ESP32', 'Écosystème mature'],
        cons: ['Pas de sécurité native', 'Configuration TLS nécessaire'],
        score: 9
      },
      {
        name: 'HTTP/REST',
        selected: false,
        pros: ['Simple', 'Universel', 'Outils nombreux'],
        cons: ['Overhead élevé', 'Polling nécessaire', 'Consommation batterie'],
        score: 5
      },
      {
        name: 'CoAP',
        selected: false,
        pros: ['Léger', 'UDP', 'Adapté contraintes'],
        cons: ['Moins répandu', 'Support limité', 'Complexité'],
        score: 6
      }
    ]
  },
  {
    category: 'Event Streaming / Messaging',
    choices: [
      {
        name: 'Apache Kafka',
        selected: true,
        pros: ['Event sourcing natif', 'Scalabilité horizontale', 'Rétention configurable', 'Replay possible', 'Écosystème Spring Kafka'],
        cons: ['Complexité opérationnelle', 'Nécessite Zookeeper', 'Overhead mémoire'],
        score: 9
      },
      {
        name: 'RabbitMQ',
        selected: false,
        pros: ['Simple à configurer', 'Multiple patterns', 'UI de monitoring'],
        cons: ['Pas de replay natif', 'Moins adapté event streaming', 'Performances moindres'],
        score: 7
      },
      {
        name: 'Redis Streams',
        selected: false,
        pros: ['Léger', 'Rapide', 'Simple'],
        cons: ['Persistance limitée', 'Pas de partitionnement avancé', 'Moins robuste'],
        score: 6
      }
    ]
  },
  {
    category: 'Backend Framework',
    choices: [
      {
        name: 'Spring Boot',
        selected: true,
        pros: ['Écosystème riche', 'Microservices natif', 'Production-ready', 'Sécurité OAuth2'],
        cons: ['Temps de démarrage', 'Consommation mémoire'],
        score: 9
      },
      {
        name: 'Node.js + Express',
        selected: false,
        pros: ['Rapide', 'JavaScript full-stack', 'Léger'],
        cons: ['Moins structuré', 'Typage faible', 'Écosystème fragmenté'],
        score: 7
      },
      {
        name: 'Django',
        selected: false,
        pros: ['Batteries included', 'ORM puissant', 'Admin auto'],
        cons: ['Monolithique', 'Moins adapté microservices'],
        score: 6
      }
    ]
  },
  {
    category: 'Base de données',
    choices: [
      {
        name: 'PostgreSQL',
        selected: true,
        pros: ['ACID', 'Requêtes complexes', 'JSON support', 'Fiabilité', 'Index performants'],
        cons: ['Vertical scaling'],
        score: 9
      },
      {
        name: 'MongoDB',
        selected: false,
        pros: ['Schéma flexible', 'Horizontal scaling', 'JSON natif'],
        cons: ['Pas ACID complet', 'Requêtes relationnelles limitées'],
        score: 6
      },
      {
        name: 'TimescaleDB',
        selected: false,
        pros: ['Optimisé séries temporelles', 'Compatible PostgreSQL'],
        cons: ['Complexité additionnelle', 'Cas spécifique'],
        score: 7
      }
    ]
  },
  {
    category: 'Authentification',
    choices: [
      {
        name: 'Keycloak',
        selected: true,
        pros: ['OAuth2/OIDC complet', 'SSO', 'RBAC', 'UI admin', 'Open source'],
        cons: ['Lourd', 'Configuration initiale'],
        score: 9
      },
      {
        name: 'Auth0',
        selected: false,
        pros: ['SaaS', 'Simple', 'Intégrations'],
        cons: ['Coût', 'Vendor lock-in', 'Pas auto-hébergé'],
        score: 7
      },
      {
        name: 'JWT custom',
        selected: false,
        pros: ['Contrôle total', 'Léger'],
        cons: ['Développement complet', 'Rotation tokens', 'Sécurité à gérer'],
        score: 5
      }
    ]
  },
  {
    category: 'Application mobile',
    choices: [
      {
        name: 'Flutter',
        selected: true,
        pros: ['Single codebase', 'Performance native', 'UI riche', 'Hot reload'],
        cons: ['Taille app', 'Courbe apprentissage'],
        score: 9
      },
      {
        name: 'React Native',
        selected: false,
        pros: ['JavaScript', 'Communauté', 'Expo'],
        cons: ['Performance bridge', 'Dépendances natives'],
        score: 7
      },
      {
        name: 'Native (Kotlin/Swift)',
        selected: false,
        pros: ['Performance max', 'Accès complet API'],
        cons: ['Double développement', 'Coût x2'],
        score: 6
      }
    ]
  }
];

export function TechnologyComparison({ darkMode }: TechnologyComparisonProps) {
  return (
    <div className="space-y-6">
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
          <h2 className="font-semibold text-white">Comparaison des Choix Technologiques</h2>
          <p className="text-sm text-indigo-100">Analyse et justification des décisions architecturales</p>
        </div>

        <div className="p-6 space-y-8">
          {comparisons.map((comparison, idx) => (
            <div key={idx}>
              <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {comparison.category}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {comparison.choices.map((choice, choiceIdx) => (
                  <div
                    key={choiceIdx}
                    className={`rounded-lg border-2 overflow-hidden transition-all ${
                      choice.selected
                        ? 'border-green-500 shadow-lg ring-2 ring-green-500/50'
                        : darkMode
                        ? 'border-gray-700'
                        : 'border-gray-200'
                    } ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
                  >
                    {/* Header */}
                    <div className={`px-4 py-3 ${choice.selected ? 'bg-green-500' : darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                      <div className="flex items-center justify-between">
                        <span className={`font-semibold ${choice.selected ? 'text-white' : darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                          {choice.name}
                        </span>
                        {choice.selected && (
                          <div className="bg-white text-green-600 rounded-full p-1">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      {/* Score */}
                      <div className="mt-2 flex items-center gap-1">
                        {[...Array(10)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-1.5 w-full rounded-full ${
                              i < choice.score
                                ? choice.selected
                                  ? 'bg-white'
                                  : 'bg-green-500'
                                : darkMode
                                ? 'bg-gray-700'
                                : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className={`text-xs mt-1 ${choice.selected ? 'text-white/80' : darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Score: {choice.score}/10
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-3">
                      {/* Pros */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Check className="w-4 h-4 text-green-500" />
                          <span className={`text-xs font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Avantages
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {choice.pros.map((pro, proIdx) => (
                            <li key={proIdx} className={`text-xs flex items-start gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              <span className="text-green-500 mt-0.5">•</span>
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Cons */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <X className="w-4 h-4 text-red-500" />
                          <span className={`text-xs font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Inconvénients
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {choice.cons.map((con, conIdx) => (
                            <li key={conIdx} className={`text-xs flex items-start gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              <span className="text-red-500 mt-0.5">•</span>
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {idx < comparisons.length - 1 && (
                <div className={`mt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Decision Summary */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Résumé des décisions
          </h3>
        </div>
        <div className="p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
              <p className="mb-3">
                <strong>Stack technique retenu :</strong> MQTT + Kafka + Spring Boot + PostgreSQL + Keycloak + Flutter
              </p>
              <p className="mb-3">
                Cette combinaison offre le meilleur équilibre entre <strong>performance</strong>, <strong>scalabilité</strong>, 
                <strong> sécurité</strong> et <strong>maintenabilité</strong>. L'architecture microservices permet une évolution 
                modulaire avec <strong>event streaming Kafka</strong> pour le découplage inter-services, tandis que les outils choisis 
                disposent d'écosystèmes matures et d'une large communauté.
              </p>
              <p>
                Les alternatives ont été écartées principalement pour des raisons de <strong>complexité de mise en œuvre</strong>, 
                de <strong>coût</strong> (solutions SaaS) ou de <strong>limitations techniques</strong> (performances, 
                scalabilité, sécurité).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}