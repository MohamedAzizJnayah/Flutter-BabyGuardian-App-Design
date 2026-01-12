import { useState } from 'react';
import { Smartphone, Cloud, Database, Shield, Brain, Wifi, Activity, Bell } from 'lucide-react';

interface ArchitectureLayer {
  id: string;
  name: string;
  icon: any;
  color: string;
  components: string[];
  description: string;
}

export function ArchitectureView() {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);

  const layers: ArchitectureLayer[] = [
    {
      id: 'iot',
      name: 'Couche IoT',
      icon: Activity,
      color: 'from-purple-500 to-pink-500',
      components: ['Bracelet ESP32', 'Capteurs (T°, SpO₂, FC)', 'Capteur humidité', 'Accéléromètre'],
      description: 'Collecte en temps réel des signaux vitaux et indicateurs contextuels'
    },
    {
      id: 'mqtt',
      name: 'Bus de Messages',
      icon: Wifi,
      color: 'from-orange-500 to-red-500',
      components: ['HiveMQ Broker', 'Topics iot/vitals', 'Topics app/status', 'QoS & LWT'],
      description: 'Communication légère et fiable entre le bracelet et le backend'
    },
    {
      id: 'backend',
      name: 'Backend Microservices',
      icon: Cloud,
      color: 'from-blue-500 to-cyan-500',
      components: ['API Gateway', 'Sensor-service', 'Alert-service', 'Profile-service'],
      description: 'Ingestion, traitement et exposition des données via API REST'
    },
    {
      id: 'ai',
      name: 'Intelligence Artificielle',
      icon: Brain,
      color: 'from-green-500 to-emerald-500',
      components: ['Microservice Flask', 'Prédiction d\'état', 'Explainability', 'Chatbot RAG'],
      description: 'Analyse prédictive et assistant conversationnel non médical'
    },
    {
      id: 'security',
      name: 'Sécurité & Secrets',
      icon: Shield,
      color: 'from-yellow-500 to-amber-500',
      components: ['Keycloak (OIDC)', 'JWT & RBAC', 'HashiCorp Vault', 'TLS en production'],
      description: 'Authentification, autorisation et gestion sécurisée des secrets'
    },
    {
      id: 'data',
      name: 'Persistance',
      icon: Database,
      color: 'from-indigo-500 to-purple-500',
      components: ['PostgreSQL', 'Sensor readings', 'Alerts', 'User profiles'],
      description: 'Stockage structuré des mesures, alertes et profils utilisateurs'
    },
    {
      id: 'mobile',
      name: 'Application Mobile',
      icon: Smartphone,
      color: 'from-pink-500 to-rose-500',
      components: ['Flutter App', 'Dashboard temps réel', 'Historique & graphiques', 'Gestion alertes'],
      description: 'Interface utilisateur pour visualisation et interaction'
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Cloud className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-gray-900">Architecture Globale</h2>
            <p className="text-gray-600">Vue d'ensemble du système BabyGuardian</p>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {layers.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.id}
                onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
                className={`relative bg-white border-2 rounded-xl p-6 cursor-pointer transition-all ${
                  selectedLayer === layer.id
                    ? 'border-blue-500 shadow-xl scale-105'
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${layer.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">{layer.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{layer.description}</p>
                <div className="flex flex-wrap gap-2">
                  {layer.components.map((comp, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Flow Arrows */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6">
          <h3 className="text-gray-900 mb-4">Flux de Communication</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-white rounded-lg p-3 text-center shadow-sm">
                <Activity className="w-5 h-5 mx-auto mb-1 text-purple-500" />
                <p className="text-sm text-gray-700">Bracelet IoT</p>
              </div>
              <div className="text-2xl text-gray-400">→</div>
              <div className="flex-1 bg-white rounded-lg p-3 text-center shadow-sm">
                <Wifi className="w-5 h-5 mx-auto mb-1 text-orange-500" />
                <p className="text-sm text-gray-700">MQTT</p>
              </div>
              <div className="text-2xl text-gray-400">→</div>
              <div className="flex-1 bg-white rounded-lg p-3 text-center shadow-sm">
                <Cloud className="w-5 h-5 mx-auto mb-1 text-blue-500" />
                <p className="text-sm text-gray-700">Backend</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-white rounded-lg p-3 text-center shadow-sm">
                <Database className="w-5 h-5 mx-auto mb-1 text-indigo-500" />
                <p className="text-sm text-gray-700">PostgreSQL</p>
              </div>
              <div className="text-2xl text-gray-400">↔</div>
              <div className="flex-1 bg-white rounded-lg p-3 text-center shadow-sm">
                <Brain className="w-5 h-5 mx-auto mb-1 text-green-500" />
                <p className="text-sm text-gray-700">IA Service</p>
              </div>
              <div className="text-2xl text-gray-400">→</div>
              <div className="flex-1 bg-white rounded-lg p-3 text-center shadow-sm">
                <Smartphone className="w-5 h-5 mx-auto mb-1 text-pink-500" />
                <p className="text-sm text-gray-700">App Mobile</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-gray-900 mb-2">Surveillance Continue</h3>
          <p className="text-sm text-gray-600">
            Mesure en temps réel de la température, SpO₂, fréquence cardiaque et indicateurs contextuels
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <Bell className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-gray-900 mb-2">Alertes Intelligentes</h3>
          <p className="text-sm text-gray-600">
            Détection personnalisée basée sur la baseline avec explications claires et réduction des fausses alertes
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-gray-900 mb-2">Sécurité Renforcée</h3>
          <p className="text-sm text-gray-600">
            Authentification OAuth2/OIDC, gestion des secrets via Vault et chiffrement des communications
          </p>
        </div>
      </div>
    </div>
  );
}
