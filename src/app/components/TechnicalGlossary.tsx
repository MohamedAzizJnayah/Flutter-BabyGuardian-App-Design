import React, { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';

interface TechnicalGlossaryProps {
  darkMode: boolean;
}

const glossaryTerms = [
  {
    term: 'MQTT',
    category: 'Protocoles',
    definition: 'Message Queuing Telemetry Transport - Protocole de messagerie publish/subscribe léger conçu pour l\'IoT et les réseaux à bande passante limitée.',
    usage: 'Utilisé pour la communication entre le bracelet ESP32 et le broker HiveMQ.'
  },
  {
    term: 'QoS',
    category: 'Protocoles',
    definition: 'Quality of Service - Niveau de garantie de livraison des messages MQTT (0: at most once, 1: at least once, 2: exactly once).',
    usage: 'QoS 1 recommandé pour les messages critiques de statut device.'
  },
  {
    term: 'Apache Kafka',
    category: 'Infrastructure',
    definition: 'Plateforme distribuée de streaming d\'événements permettant la publication, le stockage et le traitement de flux de données en temps réel.',
    usage: 'Event streaming entre microservices (sensor-readings, alerts, predictions topics).'
  },
  {
    term: 'Zookeeper',
    category: 'Infrastructure',
    definition: 'Service de coordination distribuée utilisé par Kafka pour la gestion des métadonnées et l\'élection de leaders.',
    usage: 'Coordination du cluster Kafka dans l\'architecture BabyGuardian.'
  },
  {
    term: 'Event Sourcing',
    category: 'Architecture',
    definition: 'Pattern architectural stockant l\'état d\'une application comme une séquence d\'événements immuables.',
    usage: 'Kafka permet le replay d\'événements pour audit et reconstitution d\'état.'
  },
  {
    term: 'Consumer Group',
    category: 'Infrastructure',
    definition: 'Groupe de consommateurs Kafka partageant la lecture d\'un topic, permettant parallélisation et fault tolerance.',
    usage: 'alert-consumer et ai-consumer groups pour traiter les événements sensor-readings.'
  },
  {
    term: 'OAuth2',
    category: 'Sécurité',
    definition: 'Framework d\'autorisation permettant aux applications d\'obtenir un accès limité aux ressources d\'un utilisateur sans exposer ses credentials.',
    usage: 'Implémenté via Keycloak pour l\'authentification de l\'application Flutter.'
  },
  {
    term: 'OIDC',
    category: 'Sécurité',
    definition: 'OpenID Connect - Couche d\'identité au-dessus d\'OAuth2 qui permet la vérification d\'identité et l\'obtention d\'informations de profil.',
    usage: 'Utilisé avec Keycloak pour l\'authentification SSO.'
  },
  {
    term: 'JWT',
    category: 'Sécurité',
    definition: 'JSON Web Token - Standard ouvert (RFC 7519) pour créer des tokens d\'accès basés sur JSON signés numériquement.',
    usage: 'Tokens émis par Keycloak et validés par les microservices Spring Boot.'
  },
  {
    term: 'Microservices',
    category: 'Architecture',
    definition: 'Architecture applicative qui structure l\'application comme un ensemble de services faiblement couplés, déployables indépendamment.',
    usage: 'BabyGuardian utilise 4 microservices : Sensor, Alert, Profile et AI Service.'
  },
  {
    term: 'Spring Boot',
    category: 'Frameworks',
    definition: 'Framework Java simplifiant la création d\'applications Spring autonomes et production-ready avec configuration minimale.',
    usage: 'Framework principal pour les microservices backend.'
  },
  {
    term: 'Spring Cloud Gateway',
    category: 'Frameworks',
    definition: 'API Gateway basée sur Spring Boot permettant le routage, la sécurité et la limitation de débit des requêtes.',
    usage: 'Point d\'entrée unique pour toutes les requêtes API externes.'
  },
  {
    term: 'Docker',
    category: 'DevOps',
    definition: 'Plateforme de conteneurisation permettant d\'empaqueter une application et ses dépendances dans un conteneur isolé.',
    usage: 'Tous les composants BabyGuardian sont conteneurisés.'
  },
  {
    term: 'Docker Compose',
    category: 'DevOps',
    definition: 'Outil pour définir et exécuter des applications Docker multi-conteneurs via un fichier YAML.',
    usage: 'Orchestre PostgreSQL, Keycloak, Vault, services Spring et Flask.'
  },
  {
    term: 'Vault',
    category: 'Sécurité',
    definition: 'Outil HashiCorp pour la gestion sécurisée des secrets (mots de passe, tokens, clés API) avec rotation automatique.',
    usage: 'Stocke les credentials PostgreSQL, tokens internes et clés de chiffrement.'
  },
  {
    term: 'PostgreSQL',
    category: 'Base de données',
    definition: 'Système de gestion de base de données relationnelle objet (ORDBMS) open source, conforme ACID.',
    usage: 'Stocke les mesures, alertes, profils et métadonnées.'
  },
  {
    term: 'RAG',
    category: 'IA',
    definition: 'Retrieval-Augmented Generation - Technique combinant recherche de documents et génération de texte pour produire des réponses contextualisées.',
    usage: 'Utilisé dans le chatbot pour fournir des réponses basées sur la documentation.'
  },
  {
    term: 'SSE',
    category: 'Protocoles',
    definition: 'Server-Sent Events - Technologie permettant à un serveur de pousser des mises à jour en temps réel vers le client via HTTP.',
    usage: 'Streaming temps réel des alertes vers l\'application Flutter.'
  },
  {
    term: 'WebSocket',
    category: 'Protocoles',
    definition: 'Protocole de communication bidirectionnelle full-duplex sur une connexion TCP persistante.',
    usage: 'Alternative à SSE pour les mises à jour temps réel (implémentation future).'
  },
  {
    term: 'Flutter',
    category: 'Frameworks',
    definition: 'Framework UI de Google pour créer des applications natives compilées pour mobile, web et desktop à partir d\'une seule codebase.',
    usage: 'Application mobile BabyGuardian (Android/iOS).'
  },
  {
    term: 'Baseline',
    category: 'Métier',
    definition: 'Valeurs physiologiques normales propres à un bébé, calculées sur une période d\'observation (température, SpO₂, FC moyens).',
    usage: 'Référence personnalisée pour la détection d\'anomalies.'
  },
  {
    term: 'SpO₂',
    category: 'Métier',
    definition: 'Saturation pulsée en oxygène - Mesure non-invasive du pourcentage d\'hémoglobine saturée en oxygène dans le sang.',
    usage: 'Indicateur clé de l\'oxygénation, valeur normale > 95%.'
  },
  {
    term: 'RBAC',
    category: 'Sécurité',
    definition: 'Role-Based Access Control - Modèle de contrôle d\'accès basé sur les rôles assignés aux utilisateurs.',
    usage: 'Gestion des permissions (PARENT, ADMIN) via Keycloak.'
  },
  {
    term: 'ACID',
    category: 'Base de données',
    definition: 'Atomicity, Consistency, Isolation, Durability - Propriétés garantissant la fiabilité des transactions en base de données.',
    usage: 'PostgreSQL garantit ACID pour l\'intégrité des données.'
  },
  {
    term: 'API REST',
    category: 'Architecture',
    definition: 'REpresentational State Transfer - Style d\'architecture pour les services web utilisant HTTP et les principes CRUD.',
    usage: 'Tous les microservices exposent des API REST.'
  },
  {
    term: 'LWT',
    category: 'Protocoles',
    definition: 'Last Will and Testament - Message MQTT publié automatiquement par le broker si un client se déconnecte de manière inattendue.',
    usage: 'Détection de déconnexion du bracelet IoT.'
  },
  {
    term: 'Flyway',
    category: 'DevOps',
    definition: 'Outil de migration de base de données versionnée, permettant de gérer l\'évolution du schéma.',
    usage: 'Gestion des migrations PostgreSQL (création tables, index).'
  },
  {
    term: 'HiveMQ',
    category: 'Infrastructure',
    definition: 'Broker MQTT enterprise-grade, hautement scalable et conforme MQTT 3.1.1 et 5.0.',
    usage: 'Broker MQTT central pour la communication IoT.'
  },
  {
    term: 'Flask',
    category: 'Frameworks',
    definition: 'Micro-framework web Python léger et flexible, idéal pour les API et microservices.',
    usage: 'Microservice IA pour prédiction, explication et chatbot RAG.'
  }
];

export function TechnicalGlossary({ darkMode }: TechnicalGlossaryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(glossaryTerms.map(t => t.category)));

  const filteredTerms = glossaryTerms.filter(term => {
    const matchesSearch = searchTerm === '' || 
      term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
        <h2 className="font-semibold text-white">Glossaire Technique</h2>
        <p className="text-sm text-purple-100">Définitions des termes et concepts utilisés dans BabyGuardian</p>
      </div>

      <div className="p-6">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Rechercher un terme..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm border outline-none transition-colors ${
                darkMode 
                  ? 'bg-gray-700 text-white border-gray-600 placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50' 
                  : 'bg-white text-gray-900 border-gray-300 placeholder-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50'
              }`}
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                !selectedCategory
                  ? 'bg-purple-600 text-white shadow-md'
                  : darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Tous
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white shadow-md'
                    : darkMode 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="space-y-4">
          {filteredTerms.length === 0 ? (
            <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Aucun terme trouvé</p>
            </div>
          ) : (
            filteredTerms.map((term, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border ${
                  darkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'
                } hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <h3 className={`font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                      {term.term}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700 border border-gray-300'
                    }`}>
                      {term.category}
                    </span>
                  </div>
                </div>

                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  {term.definition}
                </p>

                <div className={`text-xs p-2 rounded ${darkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'}`}>
                  <span className={`font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    Usage dans BabyGuardian :
                  </span>{' '}
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    {term.usage}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        <div className={`mt-6 pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between text-sm">
            <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
              {filteredTerms.length} terme(s) affiché(s) sur {glossaryTerms.length}
            </span>
            <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
              {categories.length} catégories
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}