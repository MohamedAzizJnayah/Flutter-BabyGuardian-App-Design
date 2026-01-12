import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

interface ComponentDetailsProps {
  componentId: string | null;
  onClose: () => void;
  darkMode: boolean;
}

const componentData: Record<string, any> = {
  bracelet: {
    name: 'Bracelet IoT (ESP32)',
    layer: 'Couche IoT',
    color: 'blue',
    description: 'Dispositif portable pour nourrissons équipé de capteurs physiologiques',
    technologies: ['ESP32', 'Arduino', 'MQTT Client', 'Capteurs biométriques'],
    responsibilities: [
      'Mesure continue de la température corporelle',
      'Surveillance SpO₂ (saturation en oxygène)',
      'Monitoring de la fréquence cardiaque',
      'Détection de mouvement et d\'humidité',
      'Transmission des données via MQTT'
    ],
    dataFlow: [
      'Collecte des données capteurs',
      'Filtrage et validation locale',
      'Sérialisation JSON',
      'Publication MQTT sur topics dédiés'
    ]
  },
  mqtt: {
    name: 'HiveMQ Broker',
    layer: 'Infrastructure',
    color: 'purple',
    description: 'Bus de messages léger pour communication IoT temps réel',
    technologies: ['HiveMQ', 'MQTT v3.1.1', 'QoS 0/1', 'Last Will & Testament'],
    responsibilities: [
      'Réception des publications du bracelet',
      'Distribution des messages aux abonnés',
      'Gestion des connexions persistantes',
      'Détection de déconnexion (LWT)',
      'Garantie de livraison (QoS)'
    ],
    dataFlow: [
      'Topics: iot/vitals/{deviceId}',
      'Topics: app/status/{deviceId}',
      'Abonnés: Sensor-service, Alert-service'
    ]
  },
  kafka: {
    name: 'Apache Kafka',
    layer: 'Infrastructure',
    color: 'purple',
    description: 'Plateforme de streaming d\'événements distribués pour communication inter-microservices',
    technologies: ['Apache Kafka', 'Zookeeper', 'Spring Kafka', 'Consumer Groups', 'Partitions'],
    responsibilities: [
      'Event streaming entre microservices',
      'Buffer découplement producteurs/consommateurs',
      'Garantie de l\'ordre des messages (par partition)',
      'Rétention des événements configurables',
      'Scalabilité horizontale avec partitions'
    ],
    dataFlow: [
      'Topic: sensor-readings (produit par Sensor-service)',
      'Topic: alerts (produit par Alert-service)',
      'Topic: predictions (produit par AI-service)',
      'Consumer Groups: alert-consumer, ai-consumer',
      'Permet replay et event sourcing'
    ]
  },
  gateway: {
    name: 'API Gateway',
    layer: 'Backend Microservices',
    color: 'green',
    description: 'Point d\'entrée unique pour toutes les requêtes externes',
    technologies: ['Spring Cloud Gateway', 'OAuth2 Resource Server', 'CORS', 'Rate Limiting'],
    responsibilities: [
      'Routage des requêtes vers les microservices',
      'Validation des jetons JWT (Keycloak)',
      'Application des politiques CORS',
      'Limitation du taux de requêtes',
      'Agrégation de réponses'
    ],
    dataFlow: [
      'Réception requêtes HTTPS depuis Flutter',
      'Vérification JWT avec Keycloak',
      'Routage vers sensor/alert/profile services',
      'Retour des réponses au client'
    ]
  },
  'sensor-service': {
    name: 'Sensor Service',
    layer: 'Backend Microservices',
    color: 'green',
    description: 'Microservice d\'ingestion et de persistance des mesures',
    technologies: ['Spring Boot', 'Spring Data JPA', 'MQTT Client', 'Spring Kafka Producer', 'PostgreSQL'],
    responsibilities: [
      'Abonnement aux topics MQTT vitals',
      'Parsing et validation des messages JSON',
      'Normalisation des données',
      'Persistance dans PostgreSQL',
      'Publication d\'événements vers Kafka',
      'Exposition API REST (latest/history)'
    ],
    dataFlow: [
      'Subscribe: iot/vitals/{deviceId}',
      'Validation des champs obligatoires',
      'INSERT dans table sensor_readings',
      'Produce Kafka: topic sensor-readings',
      'GET /api/sensors/{deviceId}/latest',
      'GET /api/sensors/{deviceId}/history'
    ]
  },
  'alert-service': {
    name: 'Alert Service',
    layer: 'Backend Microservices',
    color: 'green',
    description: 'Détection d\'anomalies et génération d\'alertes explicites',
    technologies: ['Spring Boot', 'Spring Kafka Consumer', 'SSE / WebSocket', 'PostgreSQL', 'Spring Events'],
    responsibilities: [
      'Consommation d\'événements depuis Kafka',
      'Analyse en temps réel des mesures',
      'Détection de seuils et tendances',
      'Comparaison avec baseline personnalisée',
      'Génération d\'alertes avec explication',
      'Publication d\'alertes vers Kafka',
      'Streaming temps réel vers Flutter (SSE)'
    ],
    dataFlow: [
      'Consume Kafka: topic sensor-readings',
      'Règles: fièvre, hypoxie, tachycardie, device offline',
      'Appel AI-service pour prédiction',
      'INSERT dans table alerts',
      'Produce Kafka: topic alerts',
      'Push SSE vers clients connectés'
    ]
  },
  'profile-service': {
    name: 'Profile Service',
    layer: 'Backend Microservices',
    color: 'green',
    description: 'Gestion des profils bébé et calcul de baseline personnalisée',
    technologies: ['Spring Boot', 'Spring Data JPA', 'PostgreSQL'],
    responsibilities: [
      'CRUD des profils bébé (nom, date de naissance)',
      'Association device ↔ bébé',
      'Calcul de baseline (valeurs normales)',
      'Stockage des plages personnalisées',
      'Configuration de sensibilité des alertes'
    ],
    dataFlow: [
      'POST /api/profiles (création profil)',
      'GET /api/profiles/{babyId}',
      'PUT /api/profiles/{babyId}/baseline',
      'Utilisé par Alert-service pour comparaison'
    ]
  },
  'ai-service': {
    name: 'AI Service (Flask)',
    layer: 'Intelligence Artificielle',
    color: 'orange',
    description: 'Microservice IA pour prédiction, explication et chatbot RAG',
    technologies: ['Flask', 'Python', 'Scikit-learn / TensorFlow', 'LangChain', 'Vector DB'],
    responsibilities: [
      'Estimation d\'un état global (score)',
      'Prédiction de risques (fièvre, hypoxie, tachycardie)',
      'Explication des alertes (tendance, contexte)',
      'Chatbot RAG avec base de connaissances',
      'Disclaimer non-médical systématique'
    ],
    dataFlow: [
      'POST /predict → score + probabilités de risques',
      'POST /explain → justification textuelle',
      'POST /chat → RAG (retrieval + generation)',
      'Consommé par Alert-service et Flutter'
    ]
  },
  keycloak: {
    name: 'Keycloak',
    layer: 'Infrastructure Sécurité',
    color: 'purple',
    description: 'Serveur d\'authentification et d\'autorisation OAuth2/OIDC',
    technologies: ['Keycloak', 'OAuth2', 'OpenID Connect', 'JWT', 'RBAC'],
    responsibilities: [
      'Authentification des utilisateurs (parents)',
      'Émission de jetons JWT',
      'Gestion des rôles (PARENT, ADMIN)',
      'Validation des jetons par les microservices',
      'SSO (Single Sign-On)'
    ],
    dataFlow: [
      'Flutter → POST /auth/realms/{realm}/protocol/openid-connect/token',
      'Keycloak → JWT access_token + refresh_token',
      'Gateway/Services → Vérification signature JWT',
      'RBAC sur endpoints sensibles'
    ]
  },
  vault: {
    name: 'HashiCorp Vault',
    layer: 'Infrastructure Sécurité',
    color: 'purple',
    description: 'Gestion centralisée et sécurisée des secrets',
    technologies: ['HashiCorp Vault', 'Spring Cloud Vault', 'KV Secrets Engine'],
    responsibilities: [
      'Stockage des credentials PostgreSQL',
      'Gestion des clés API',
      'Rotation automatique des secrets',
      'Injection des secrets aux microservices',
      'Audit trail des accès'
    ],
    dataFlow: [
      'Microservices → Spring Cloud Vault bootstrap',
      'Vault → Injection secrets dans application.yml',
      'Évite secrets en clair dans le code',
      'Rotation programmée'
    ]
  },
  postgres: {
    name: 'PostgreSQL',
    layer: 'Infrastructure Persistance',
    color: 'purple',
    description: 'Base de données relationnelle pour persistance des données',
    technologies: ['PostgreSQL 16', 'Spring Data JPA', 'Flyway/Liquibase'],
    responsibilities: [
      'Stockage des mesures (sensor_readings)',
      'Persistance des alertes',
      'Gestion des profils bébé et devices',
      'Historique et baseline',
      'Index optimisés (deviceId, timestamp)'
    ],
    dataFlow: [
      'Tables: users, babies, devices, sensor_readings, alerts, profiles',
      'Index: (device_id, timestamp) pour performance',
      'Migrations via Flyway',
      'Connexions poolées via HikariCP'
    ]
  },
  flutter: {
    name: 'Application Flutter',
    layer: 'Client Mobile',
    color: 'pink',
    description: 'Application mobile multi-plateforme (Android/iOS)',
    technologies: ['Flutter', 'Dart', 'Bloc/Riverpod', 'SSE/WebSocket', 'OAuth2 PKCE'],
    responsibilities: [
      'Authentification via Keycloak (OIDC)',
      'Dashboard temps réel (dernières mesures)',
      'Historique et courbes de tendances',
      'Liste et détails des alertes',
      'Chatbot RAG pour conseils',
      'Notifications push (future)'
    ],
    dataFlow: [
      'Login → Keycloak (OAuth2 PKCE)',
      'SSE /api/alerts/stream → temps réel',
      'GET /api/sensors/{deviceId}/history',
      'POST /api/ai/chat (chatbot)',
      'WebSocket pour updates instantanées'
    ]
  }
};

export function ComponentDetails({ componentId, onClose, darkMode }: ComponentDetailsProps) {
  if (!componentId) {
    return (
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-lg border p-6`}>
        <div className="flex items-center justify-center h-64 text-gray-400">
          <div className="text-center">
            <Info className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">Sélectionnez un composant pour voir les détails</p>
          </div>
        </div>
      </div>
    );
  }

  const data = componentData[componentId];
  
  if (!data) return null;

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    pink: 'bg-pink-500'
  };

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-lg border overflow-hidden`}>
      {/* Header */}
      <div className={`${colorMap[data.color]} px-6 py-4 flex items-center justify-between`}>
        <div>
          <h3 className="font-semibold text-white">{data.name}</h3>
          <p className="text-xs text-white/80">{data.layer}</p>
        </div>
        <button 
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6 max-h-[600px] overflow-y-auto">
        {/* Description */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-blue-600" />
            <h4 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Description</h4>
          </div>
          <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{data.description}</p>
        </div>

        {/* Technologies */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <h4 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Technologies</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.technologies.map((tech: string, idx: number) => (
              <span 
                key={idx}
                className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                  darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Responsibilities */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-orange-600" />
            <h4 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Responsabilités</h4>
          </div>
          <ul className="space-y-2">
            {data.responsibilities.map((resp: string, idx: number) => (
              <li key={idx} className={`flex items-start gap-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <span className="text-orange-500 mt-1">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Data Flow */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 rounded-full bg-blue-600"></div>
            <h4 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Flux de données</h4>
          </div>
          <div className={`rounded-lg p-3 space-y-2 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            {data.dataFlow.map((flow: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-blue-600 font-mono text-xs mt-0.5">{idx + 1}.</span>
                <span className={`text-xs font-mono ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{flow}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}