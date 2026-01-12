import React from 'react';
import { Activity, Database, Lock, Cloud, Smartphone, Cpu, Shield, Key, Zap } from 'lucide-react';

interface ArchitectureDiagramProps {
  onSelectComponent: (id: string) => void;
  onSelectFlow: (flowType: string) => void;
  selectedComponent: string | null;
  selectedLayers: string[];
  searchQuery: string;
  darkMode: boolean;
}

interface Component {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  position: { x: number; y: number };
  layer: string;
}

const components: Component[] = [
  // Couche IoT
  {
    id: 'bracelet',
    name: 'Bracelet IoT',
    description: 'ESP32 + Capteurs',
    icon: <Activity className="w-5 h-5" />,
    color: 'bg-blue-500',
    position: { x: 50, y: 50 },
    layer: 'iot'
  },
  
  // Infrastructure
  {
    id: 'mqtt',
    name: 'HiveMQ Broker',
    description: 'Bus MQTT',
    icon: <Cloud className="w-5 h-5" />,
    color: 'bg-purple-500',
    position: { x: 50, y: 200 },
    layer: 'infra'
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    description: 'Event Streaming',
    icon: <Zap className="w-5 h-5" />,
    color: 'bg-purple-600',
    position: { x: 250, y: 50 },
    layer: 'infra'
  },
  
  // Backend Microservices
  {
    id: 'gateway',
    name: 'API Gateway',
    description: 'Spring Cloud Gateway',
    icon: <Shield className="w-5 h-5" />,
    color: 'bg-green-600',
    position: { x: 250, y: 150 },
    layer: 'backend'
  },
  {
    id: 'sensor-service',
    name: 'Sensor Service',
    description: 'Ingestion & Persistance',
    icon: <Cpu className="w-5 h-5" />,
    color: 'bg-green-500',
    position: { x: 250, y: 250 },
    layer: 'backend'
  },
  {
    id: 'alert-service',
    name: 'Alert Service',
    description: 'Détection & Alertes',
    icon: <Activity className="w-5 h-5" />,
    color: 'bg-green-500',
    position: { x: 250, y: 350 },
    layer: 'backend'
  },
  {
    id: 'profile-service',
    name: 'Profile Service',
    description: 'Gestion Profils & Baseline',
    icon: <Database className="w-5 h-5" />,
    color: 'bg-green-500',
    position: { x: 250, y: 450 },
    layer: 'backend'
  },
  
  // IA
  {
    id: 'ai-service',
    name: 'AI Service',
    description: 'Flask - Prédiction & RAG',
    icon: <Cpu className="w-5 h-5" />,
    color: 'bg-orange-500',
    position: { x: 450, y: 300 },
    layer: 'ai'
  },
  
  // Sécurité & Infrastructure
  {
    id: 'keycloak',
    name: 'Keycloak',
    description: 'OAuth2 / OIDC',
    icon: <Lock className="w-5 h-5" />,
    color: 'bg-purple-600',
    position: { x: 450, y: 100 },
    layer: 'infra'
  },
  {
    id: 'vault',
    name: 'HashiCorp Vault',
    description: 'Gestion Secrets',
    icon: <Key className="w-5 h-5" />,
    color: 'bg-purple-600',
    position: { x: 450, y: 180 },
    layer: 'infra'
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    description: 'Base de données',
    icon: <Database className="w-5 h-5" />,
    color: 'bg-purple-500',
    position: { x: 450, y: 450 },
    layer: 'infra'
  },
  
  // Client
  {
    id: 'flutter',
    name: 'App Flutter',
    description: 'Application Mobile',
    icon: <Smartphone className="w-5 h-5" />,
    color: 'bg-pink-500',
    position: { x: 50, y: 350 },
    layer: 'client'
  }
];

const connections = [
  // Bracelet -> MQTT
  { from: 'bracelet', to: 'mqtt', label: 'MQTT Publish', color: 'stroke-blue-400' },
  
  // MQTT -> Sensor Service
  { from: 'mqtt', to: 'sensor-service', label: 'Subscribe', color: 'stroke-green-400' },
  
  // Sensor Service -> Kafka (publish events)
  { from: 'sensor-service', to: 'kafka', label: 'Produce Events', color: 'stroke-purple-400' },
  
  // Sensor Service -> PostgreSQL
  { from: 'sensor-service', to: 'postgres', label: 'Write', color: 'stroke-gray-400' },
  
  // Kafka -> Alert Service
  { from: 'kafka', to: 'alert-service', label: 'Consume', color: 'stroke-purple-400' },
  
  // Kafka -> AI Service
  { from: 'kafka', to: 'ai-service', label: 'Stream Data', color: 'stroke-purple-400' },
  
  // Alert Service -> AI Service
  { from: 'alert-service', to: 'ai-service', label: 'Predict', color: 'stroke-orange-400' },
  
  // Alert Service -> Kafka
  { from: 'alert-service', to: 'kafka', label: 'Publish Alerts', color: 'stroke-purple-400' },
  
  // Alert Service -> PostgreSQL
  { from: 'alert-service', to: 'postgres', label: 'Store', color: 'stroke-gray-400' },
  
  // Profile Service -> PostgreSQL
  { from: 'profile-service', to: 'postgres', label: 'Read/Write', color: 'stroke-gray-400' },
  
  // Flutter -> Gateway
  { from: 'flutter', to: 'gateway', label: 'HTTPS/WSS', color: 'stroke-pink-400' },
  
  // Flutter -> Keycloak
  { from: 'flutter', to: 'keycloak', label: 'Auth', color: 'stroke-purple-400' },
  
  // Gateway -> Services
  { from: 'gateway', to: 'sensor-service', label: 'Route', color: 'stroke-green-400' },
  { from: 'gateway', to: 'alert-service', label: 'Route', color: 'stroke-green-400' },
  { from: 'gateway', to: 'profile-service', label: 'Route', color: 'stroke-green-400' },
  
  // Gateway -> Keycloak
  { from: 'gateway', to: 'keycloak', label: 'Verify JWT', color: 'stroke-purple-400' },
  
  // Services -> Vault
  { from: 'gateway', to: 'vault', label: 'Secrets', color: 'stroke-purple-400' }
];

export function ArchitectureDiagram({ 
  onSelectComponent, 
  selectedComponent, 
  selectedLayers, 
  searchQuery,
  darkMode 
}: ArchitectureDiagramProps) {
  // Filter components based on selected layers and search query
  const filteredComponents = components.filter(comp => {
    const layerMatch = selectedLayers.includes(comp.layer);
    const searchMatch = searchQuery === '' || 
      comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchQuery.toLowerCase());
    return layerMatch && searchMatch;
  });

  // Filter connections to only show those between visible components
  const visibleComponentIds = new Set(filteredComponents.map(c => c.id));
  const filteredConnections = connections.filter(conn => 
    visibleComponentIds.has(conn.from) && visibleComponentIds.has(conn.to)
  );

  return (
    <div className={`relative w-full h-[700px] rounded-lg border-2 ${
      darkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'
    }`}>
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
        {/* Draw connections */}
        {filteredConnections.map((conn, idx) => {
          const fromComp = components.find(c => c.id === conn.from);
          const toComp = components.find(c => c.id === conn.to);
          
          if (!fromComp || !toComp) return null;
          
          const x1 = fromComp.position.x + 60;
          const y1 = fromComp.position.y + 40;
          const x2 = toComp.position.x + 60;
          const y2 = toComp.position.y + 40;
          
          // Calculate midpoint for label
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          
          return (
            <g key={idx}>
              <defs>
                <marker
                  id={`arrowhead-${idx}`}
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" className={conn.color.replace('stroke-', 'fill-')} />
                </marker>
              </defs>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={`${conn.color} stroke-2 transition-all`}
                strokeDasharray="5,5"
                markerEnd={`url(#arrowhead-${idx})`}
              />
              <rect
                x={midX - 40}
                y={midY - 12}
                width="80"
                height="24"
                className={darkMode ? 'fill-gray-800' : 'fill-white'}
                rx="4"
              />
              <text
                x={midX}
                y={midY + 4}
                className={`text-xs font-medium ${darkMode ? 'fill-gray-300' : 'fill-gray-600'}`}
                textAnchor="middle"
              >
                {conn.label}
              </text>
            </g>
          );
        })}
      </svg>
      
      {/* Draw components */}
      {filteredComponents.map((component) => {
        const isHighlighted = searchQuery !== '' && 
          (component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           component.description.toLowerCase().includes(searchQuery.toLowerCase()));

        return (
          <button
            key={component.id}
            onClick={() => onSelectComponent(component.id)}
            className={`absolute flex flex-col items-center justify-center w-32 h-24 rounded-lg shadow-lg border-2 transition-all hover:scale-105 hover:shadow-xl ${
              component.color
            } text-white ${
              selectedComponent === component.id 
                ? 'ring-4 ring-yellow-400 scale-105' 
                : isHighlighted
                ? 'ring-4 ring-blue-400 scale-105 animate-pulse'
                : ''
            }`}
            style={{
              left: `${component.position.x}px`,
              top: `${component.position.y}px`,
              zIndex: 10,
              opacity: isHighlighted || searchQuery === '' ? 1 : 0.7
            }}
          >
            <div className="mb-1">{component.icon}</div>
            <div className="text-xs font-semibold text-center px-2">{component.name}</div>
            <div className="text-[10px] text-center px-2 opacity-90">{component.description}</div>
          </button>
        );
      })}
      
      {/* Layer Labels */}
      {selectedLayers.includes('iot') && (
        <div className={`absolute top-4 left-4 rounded-lg px-3 py-2 shadow-md ${
          darkMode ? 'bg-gray-800/90 text-gray-300' : 'bg-white/90 text-gray-700'
        }`}>
          <p className="text-xs font-semibold">Couche IoT</p>
        </div>
      )}
      {selectedLayers.includes('backend') && (
        <div className={`absolute top-4 left-1/3 rounded-lg px-3 py-2 shadow-md ${
          darkMode ? 'bg-gray-800/90 text-gray-300' : 'bg-white/90 text-gray-700'
        }`}>
          <p className="text-xs font-semibold">Backend Microservices</p>
        </div>
      )}
      {(selectedLayers.includes('infra') || selectedLayers.includes('ai')) && (
        <div className={`absolute top-4 right-4 rounded-lg px-3 py-2 shadow-md ${
          darkMode ? 'bg-gray-800/90 text-gray-300' : 'bg-white/90 text-gray-700'
        }`}>
          <p className="text-xs font-semibold">Infrastructure & IA</p>
        </div>
      )}
    </div>
  );
}