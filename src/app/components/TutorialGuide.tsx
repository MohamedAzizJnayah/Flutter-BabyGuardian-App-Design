import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

interface TutorialGuideProps {
  onClose: () => void;
  darkMode: boolean;
}

const tutorialSteps = [
  {
    title: 'Bienvenue dans BabyGuardian',
    content: 'Cette application vous permet d\'explorer l\'architecture complète du système BabyGuardian, un bracelet intelligent de surveillance préventive pour nourrissons.',
    image: '🏥'
  },
  {
    title: 'Navigation par onglets',
    content: 'Utilisez les onglets en haut pour naviguer entre les différentes vues : Architecture, Séquences, Docker, Base de données, Performance, Métriques, Timeline, Technologies et Glossaire.',
    image: '📑'
  },
  {
    title: 'Vue Architecture',
    content: 'Cliquez sur les composants pour voir leurs détails (technologies, responsabilités, flux de données). Les connexions entre composants sont annotées avec le type de communication.',
    image: '🏗️'
  },
  {
    title: 'Recherche et filtres',
    content: 'Utilisez la barre de recherche pour trouver un composant spécifique. Les filtres par couche (IoT, Backend, Infrastructure, IA, Client) vous permettent de simplifier la vue.',
    image: '🔍'
  },
  {
    title: 'Diagrammes de séquence',
    content: 'Visualisez les interactions entre composants sous forme animée. Contrôlez la vitesse d\'animation et suivez chaque étape du flux de données ou d\'authentification.',
    image: '📊'
  },
  {
    title: 'Docker et déploiement',
    content: 'Explorez la configuration Docker Compose, les dépendances entre conteneurs, les ports exposés et les commandes de déploiement.',
    image: '🐳'
  },
  {
    title: 'Base de données',
    content: 'Consultez le schéma relationnel PostgreSQL avec les tables, colonnes, clés primaires/étrangères, index et exemples de requêtes SQL.',
    image: '💾'
  },
  {
    title: 'Performance et métriques',
    content: 'Analysez les graphiques de latence, throughput, consommation ressources et distribution des alertes. Surveillez l\'état de chaque composant en temps réel.',
    image: '📈'
  },
  {
    title: 'Timeline du projet',
    content: 'Suivez l\'avancement du projet phase par phase, de l\'analyse initiale jusqu\'à la soutenance finale. Chaque jalon est documenté avec sa date et son statut.',
    image: '📅'
  },
  {
    title: 'Comparaison des technologies',
    content: 'Comprenez les choix architecturaux : pourquoi MQTT plutôt que HTTP ? Spring Boot vs Node.js ? PostgreSQL vs MongoDB ? Chaque décision est justifiée.',
    image: '⚖️'
  },
  {
    title: 'Glossaire technique',
    content: 'Accédez aux définitions de tous les termes techniques (MQTT, OAuth2, JWT, RAG, etc.) avec leur usage spécifique dans BabyGuardian.',
    image: '📖'
  },
  {
    title: 'Modes d\'affichage',
    content: 'Basculez entre mode clair et mode sombre avec le bouton lune/soleil. Activez le mode plein écran pour les présentations.',
    image: '🎨'
  },
  {
    title: 'Export et partage',
    content: 'Utilisez le bouton "Exporter" pour générer des captures PNG, SVG ou PDF à intégrer dans votre rapport ou présentation.',
    image: '📤'
  }
];

export function TutorialGuide({ onClose, darkMode }: TutorialGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const step = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className={`relative w-full max-w-2xl mx-4 rounded-xl shadow-2xl overflow-hidden ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-lg transition-colors ${
            darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Étape {currentStep + 1} sur {tutorialSteps.length}
              </span>
              <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {Math.round(((currentStep + 1) / tutorialSteps.length) * 100)}%
              </span>
            </div>
            <div className={`w-full h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / tutorialSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{step.image}</div>
            <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {step.title}
            </h2>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {step.content}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentStep === 0
                  ? 'opacity-50 cursor-not-allowed'
                  : ''
              } ${
                darkMode 
                  ? 'bg-gray-700 text-white hover:bg-gray-600' 
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Précédent
            </button>

            <div className="flex gap-2">
              {tutorialSteps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentStep(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentStep
                      ? 'bg-blue-600 w-6'
                      : darkMode
                      ? 'bg-gray-600 hover:bg-gray-500'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextStep}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              {currentStep === tutorialSteps.length - 1 ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Terminer
                </>
              ) : (
                <>
                  Suivant
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Skip */}
          <div className="mt-4 text-center">
            <button
              onClick={onClose}
              className={`text-sm hover:underline ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
            >
              Passer le guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
