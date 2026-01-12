import React from 'react';
import { Container, Database, Shield, Cloud, Cpu, Network } from 'lucide-react';

interface DockerDiagramProps {
  darkMode: boolean;
  searchQuery: string;
  selectedLayers: string[];
}

const containers = [
  {
    id: 'postgres',
    name: 'PostgreSQL',
    image: 'postgres:16',
    ports: ['5432:5432'],
    volumes: ['postgres-data:/var/lib/postgresql/data'],
    env: ['POSTGRES_DB=sensor-db', 'POSTGRES_USER=***', 'POSTGRES_PASSWORD=***'],
    layer: 'infra',
    color: 'bg-purple-600',
    icon: <Database className="w-6 h-6" />
  },
 
  {
    id: 'kafka',
    name: 'Apache Kafka',
    image: 'confluentinc/cp-kafka:latest',
    ports: ['9092:9092', '9093:9093'],
    dependsOn: ['zookeeper'],
    env: ['KAFKA_BROKER_ID=1', 'KAFKA_ZOOKEEPER_CONNECT=zookeeper:2181', 'KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://kafka:9092'],
    layer: 'infra',
    color: 'bg-purple-700',
    icon: <Cloud className="w-6 h-6" />
  },
  {
    id: 'keycloak',
    name: 'Keycloak',
    image: 'quay.io/keycloak/keycloak:latest',
    ports: ['8080:8080'],
    command: 'start-dev',
    env: ['KC_DB=postgres', 'KEYCLOAK_ADMIN=admin'],
    layer: 'infra',
    color: 'bg-purple-700',
    icon: <Shield className="w-6 h-6" />
  },
  {
    id: 'vault',
    name: 'HashiCorp Vault',
    image: 'hashicorp/vault:latest',
    ports: ['8200:8200'],
    capAdd: ['IPC_LOCK'],
    env: ['VAULT_DEV_ROOT_TOKEN_ID=***'],
    layer: 'infra',
    color: 'bg-purple-700',
    icon: <Shield className="w-6 h-6" />
  },
  {
    id: 'hivemq',
    name: 'HiveMQ Broker',
    image: 'hivemq/hivemq-ce:latest',
    ports: ['1883:1883', '8883:8883'],
    volumes: ['hivemq-config:/opt/hivemq/conf'],
    layer: 'infra',
    color: 'bg-purple-600',
    icon: <Cloud className="w-6 h-6" />
  },
  {
    id: 'gateway',
    name: 'API Gateway',
    image: './gateway:latest',
    build: './gateway',
    ports: ['8081:8081'],
    dependsOn: ['keycloak', 'vault'],
    env: ['SPRING_PROFILES_ACTIVE=docker'],
    layer: 'backend',
    color: 'bg-green-600',
    icon: <Network className="w-6 h-6" />
  },
  {
    id: 'sensor-service',
    name: 'Sensor Service',
    image: './sensor-service:latest',
    build: './sensor-service',
    ports: ['8082:8082'],
    dependsOn: ['postgres', 'hivemq', 'kafka', 'vault'],
    env: ['SPRING_PROFILES_ACTIVE=docker', 'SPRING_KAFKA_BOOTSTRAP_SERVERS=kafka:9092'],
    layer: 'backend',
    color: 'bg-green-500',
    icon: <Cpu className="w-6 h-6" />
  },
  {
    id: 'alert-service',
    name: 'Alert Service',
    image: './alert-service:latest',
    build: './alert-service',
    ports: ['8083:8083'],
    dependsOn: ['postgres', 'kafka', 'vault'],
    env: ['SPRING_PROFILES_ACTIVE=docker', 'SPRING_KAFKA_BOOTSTRAP_SERVERS=kafka:9092'],
    layer: 'backend',
    color: 'bg-green-500',
    icon: <Cpu className="w-6 h-6" />
  },
  {
    id: 'profile-service',
    name: 'Profile Service',
    image: './profile-service:latest',
    build: './profile-service',
    ports: ['8084:8084'],
    dependsOn: ['postgres', 'vault'],
    env: ['SPRING_PROFILES_ACTIVE=docker'],
    layer: 'backend',
    color: 'bg-green-500',
    icon: <Cpu className="w-6 h-6" />
  },
  {
    id: 'ai-service',
    name: 'AI Service (Flask)',
    image: './ai-service:latest',
    build: './ai-service',
    ports: ['5000:5000'],
    dependsOn: ['kafka'],
    env: ['FLASK_ENV=production', 'KAFKA_BOOTSTRAP_SERVERS=kafka:9092'],
    layer: 'ai',
    color: 'bg-orange-600',
    icon: <Cpu className="w-6 h-6" />
  }
];

const networks = [
  { name: 'babyguardian-network', driver: 'bridge' }
];

const volumes = [
  'postgres-data',
  'hivemq-config',
  'kafka-data',
  'zookeeper-data'
];

export function DockerDiagram({ darkMode, searchQuery, selectedLayers }: DockerDiagramProps) {
  const filteredContainers = containers.filter(c => {
    const layerMatch = selectedLayers.includes(c.layer);
    const searchMatch = searchQuery === '' || 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.image.toLowerCase().includes(searchQuery.toLowerCase());
    return layerMatch && searchMatch;
  });

  return (
    <div className="space-y-6">
      {/* Docker Compose Overview */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4">
          <h2 className="font-semibold text-white">Architecture Docker - docker-compose.yml</h2>
          <p className="text-sm text-blue-100">Orchestration des conteneurs avec Docker Compose</p>
        </div>

        <div className="p-6">
          {/* Visual Diagram */}
          <div className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-lg p-8 mb-6`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Infrastructure Layer */}
              {selectedLayers.includes('infra') && (
                <div className="space-y-4">
                  <div className={`text-center py-2 px-4 rounded-lg ${darkMode ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-100 text-purple-900'} font-semibold text-sm`}>
                    Infrastructure
                  </div>
                  {filteredContainers
                    .filter(c => c.layer === 'infra')
                    .map(container => (
                      <ContainerCard key={container.id} container={container} darkMode={darkMode} />
                    ))}
                </div>
              )}

              {/* Backend Layer */}
              {selectedLayers.includes('backend') && (
                <div className="space-y-4">
                  <div className={`text-center py-2 px-4 rounded-lg ${darkMode ? 'bg-green-900/30 text-green-300' : 'bg-green-100 text-green-900'} font-semibold text-sm`}>
                    Backend Microservices
                  </div>
                  {filteredContainers
                    .filter(c => c.layer === 'backend')
                    .map(container => (
                      <ContainerCard key={container.id} container={container} darkMode={darkMode} />
                    ))}
                </div>
              )}

              {/* AI Layer */}
              {selectedLayers.includes('ai') && (
                <div className="space-y-4">
                  <div className={`text-center py-2 px-4 rounded-lg ${darkMode ? 'bg-orange-900/30 text-orange-300' : 'bg-orange-100 text-orange-900'} font-semibold text-sm`}>
                    Intelligence Artificielle
                  </div>
                  {filteredContainers
                    .filter(c => c.layer === 'ai')
                    .map(container => (
                      <ContainerCard key={container.id} container={container} darkMode={darkMode} />
                    ))}
                </div>
              )}
            </div>

            {/* Network Visualization */}
            <div className="mt-8 pt-6 border-t border-gray-700">
              <div className={`text-sm font-semibold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Réseau Docker
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                {networks.map(network => (
                  <div key={network.name} className={`flex items-center gap-2 px-4 py-2 rounded-lg ${darkMode ? 'bg-blue-900/30 border border-blue-700' : 'bg-blue-50 border border-blue-200'}`}>
                    <Network className="w-4 h-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-900'}`}>
                      {network.name} ({network.driver})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Volumes */}
            <div className="mt-6">
              <div className={`text-sm font-semibold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Volumes Persistants
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                {volumes.map(volume => (
                  <div key={volume} className={`flex items-center gap-2 px-4 py-2 rounded-lg ${darkMode ? 'bg-purple-900/30 border border-purple-700' : 'bg-purple-50 border border-purple-200'}`}>
                    <Database className="w-4 h-4 text-purple-500" />
                    <span className={`text-sm ${darkMode ? 'text-purple-300' : 'text-purple-900'}`}>
                      {volume}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Docker Compose Code */}
          <div>
            <div className={`text-sm font-semibold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Exemple docker-compose.yml (extrait)
            </div>
            <div className={`${darkMode ? 'bg-gray-950' : 'bg-gray-900'} rounded-lg p-4 overflow-x-auto`}>
              <pre className="text-xs text-green-400 font-mono">
{`version: '3.8'

services:
  postgres:
    image: postgres:16
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: sensor-db
      POSTGRES_USER: \${DB_USER}
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - babyguardian-network

  zookeeper:
    image: confluentinc/cp-zookeeper:latest
    ports:
      - "2181:2181"
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    volumes:
      - zookeeper-data:/var/lib/zookeeper
    networks:
      - babyguardian-network

  kafka:
    image: confluentinc/cp-kafka:latest
    ports:
      - "9092:9092"
      - "9093:9093"
    depends_on:
      - zookeeper
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://kafka:9092
    volumes:
      - kafka-data:/var/lib/kafka
    networks:
      - babyguardian-network

  keycloak:
    image: quay.io/keycloak/keycloak:latest
    command: start-dev
    ports:
      - "8080:8080"
    depends_on:
      - postgres
    networks:
      - babyguardian-network

  gateway:
    build: ./gateway
    ports:
      - "8081:8081"
    depends_on:
      - keycloak
      - vault
    environment:
      SPRING_PROFILES_ACTIVE: docker
    networks:
      - babyguardian-network

  ai-service:
    build: ./ai-service
    ports:
      - "5000:5000"
    depends_on:
      - kafka
    environment:
      FLASK_ENV: production
      KAFKA_BOOTSTRAP_SERVERS: kafka:9092
    networks:
      - babyguardian-network

networks:
  babyguardian-network:
    driver: bridge

volumes:
  postgres-data:
  hivemq-config:
  kafka-data:
  zookeeper-data:`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Commands Reference */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Commandes Docker Compose
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { cmd: 'docker compose up -d', desc: 'Démarrer tous les conteneurs en arrière-plan' },
              { cmd: 'docker compose ps', desc: 'Afficher l\'état des conteneurs' },
              { cmd: 'docker compose logs -f gateway', desc: 'Suivre les logs d\'un service' },
              { cmd: 'docker compose down', desc: 'Arrêter et supprimer les conteneurs' },
              { cmd: 'docker compose build', desc: 'Reconstruire les images' },
              { cmd: 'docker compose restart sensor-service', desc: 'Redémarrer un service spécifique' }
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                <code className="text-sm text-blue-500 font-mono">{item.cmd}</code>
                <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerCard({ container, darkMode }: { container: any; darkMode: boolean }) {
  return (
    <div className={`${container.color} rounded-lg p-4 text-white shadow-lg hover:shadow-xl transition-all`}>
      <div className="flex items-center gap-3 mb-3">
        {container.icon}
        <div className="flex-1">
          <div className="font-semibold text-sm">{container.name}</div>
          <div className="text-xs opacity-80">{container.image}</div>
        </div>
      </div>
      
      {container.ports && (
        <div className="text-xs space-y-1 mb-2">
          <div className="opacity-70">Ports:</div>
          {container.ports.map((port: string, idx: number) => (
            <div key={idx} className="font-mono bg-black/20 rounded px-2 py-1">
              {port}
            </div>
          ))}
        </div>
      )}
      
      {container.dependsOn && (
        <div className="text-xs mt-2 opacity-70">
          Dépend de: {container.dependsOn.join(', ')}
        </div>
      )}
    </div>
  );
}