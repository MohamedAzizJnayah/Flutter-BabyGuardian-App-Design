import React, { useState } from 'react';
import { Database, Key, Link as LinkIcon } from 'lucide-react';

interface DatabaseERDProps {
  darkMode: boolean;
}

interface Column {
  name: string;
  type: string;
  pk?: boolean;
  fk?: string;
  unique?: boolean;
  indexed?: boolean;
}

const tables: { name: string; color: string; columns: Column[] }[] = [
  {
    name: 'users',
    color: 'bg-blue-600',
    columns: [
      { name: 'id', type: 'BIGSERIAL', pk: true },
      { name: 'email', type: 'VARCHAR(255)', unique: true },
      { name: 'password_hash', type: 'VARCHAR(255)' },
      { name: 'role', type: 'VARCHAR(50)' },
      { name: 'created_at', type: 'TIMESTAMP' }
    ]
  },
  {
    name: 'babies',
    color: 'bg-green-600',
    columns: [
      { name: 'id', type: 'BIGSERIAL', pk: true },
      { name: 'user_id', type: 'BIGINT', fk: 'users(id)' },
      { name: 'name', type: 'VARCHAR(100)' },
      { name: 'birth_date', type: 'DATE' },
      { name: 'gender', type: 'VARCHAR(10)' },
      { name: 'created_at', type: 'TIMESTAMP' }
    ]
  },
  {
    name: 'devices',
    color: 'bg-purple-600',
    columns: [
      { name: 'id', type: 'BIGSERIAL', pk: true },
      { name: 'baby_id', type: 'BIGINT', fk: 'babies(id)' },
      { name: 'device_id', type: 'VARCHAR(100)', unique: true },
      { name: 'status', type: 'VARCHAR(50)' },
      { name: 'battery_level', type: 'INT' },
      { name: 'last_seen', type: 'TIMESTAMP' }
    ]
  },
  {
    name: 'sensor_readings',
    color: 'bg-orange-600',
    columns: [
      { name: 'id', type: 'BIGSERIAL', pk: true },
      { name: 'device_id', type: 'BIGINT', fk: 'devices(id)' },
      { name: 'timestamp', type: 'TIMESTAMP', indexed: true },
      { name: 'temperature', type: 'DECIMAL(4,2)' },
      { name: 'spo2', type: 'INT' },
      { name: 'heart_rate', type: 'INT' },
      { name: 'humidity', type: 'INT' },
      { name: 'motion', type: 'DECIMAL(5,2)' },
      { name: 'signal_quality', type: 'VARCHAR(20)' }
    ]
  },
  {
    name: 'alerts',
    color: 'bg-red-600',
    columns: [
      { name: 'id', type: 'BIGSERIAL', pk: true },
      { name: 'device_id', type: 'BIGINT', fk: 'devices(id)' },
      { name: 'type', type: 'VARCHAR(50)' },
      { name: 'severity', type: 'VARCHAR(20)' },
      { name: 'message', type: 'TEXT' },
      { name: 'explanation', type: 'TEXT' },
      { name: 'is_read', type: 'BOOLEAN' },
      { name: 'created_at', type: 'TIMESTAMP', indexed: true }
    ]
  },
  {
    name: 'profiles',
    color: 'bg-indigo-600',
    columns: [
      { name: 'id', type: 'BIGSERIAL', pk: true },
      { name: 'baby_id', type: 'BIGINT', fk: 'babies(id)' },
      { name: 'baseline_temp', type: 'DECIMAL(4,2)' },
      { name: 'baseline_spo2', type: 'INT' },
      { name: 'baseline_hr', type: 'INT' },
      { name: 'alert_sensitivity', type: 'VARCHAR(20)' },
      { name: 'updated_at', type: 'TIMESTAMP' }
    ]
  }
];

const relationships = [
  { from: 'babies', to: 'users', label: 'N:1' },
  { from: 'devices', to: 'babies', label: 'N:1' },
  { from: 'sensor_readings', to: 'devices', label: 'N:1' },
  { from: 'alerts', to: 'devices', label: 'N:1' },
  { from: 'profiles', to: 'babies', label: '1:1' }
];

export function DatabaseERD({ darkMode }: DatabaseERDProps) {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* ERD Diagram */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4">
          <h2 className="font-semibold text-white">Modèle de Données PostgreSQL</h2>
          <p className="text-sm text-purple-100">Schéma relationnel de la base de données</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tables.map(table => (
              <button
                key={table.name}
                onClick={() => setSelectedTable(selectedTable === table.name ? null : table.name)}
                className={`text-left transition-all hover:scale-105 ${
                  selectedTable === table.name ? 'ring-4 ring-yellow-400' : ''
                }`}
              >
                <div className={`${table.color} rounded-lg shadow-lg overflow-hidden`}>
                  {/* Table Header */}
                  <div className="px-4 py-3 bg-black/20">
                    <div className="flex items-center gap-2 text-white">
                      <Database className="w-4 h-4" />
                      <span className="font-bold">{table.name}</span>
                    </div>
                  </div>

                  {/* Columns */}
                  <div className="bg-white dark:bg-gray-900">
                    {table.columns.map((col, idx) => (
                      <div
                        key={idx}
                        className={`px-4 py-2 text-xs border-b border-gray-200 dark:border-gray-700 ${
                          col.pk ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {col.pk && <Key className="w-3 h-3 text-yellow-600" />}
                            {col.fk && <LinkIcon className="w-3 h-3 text-blue-600" />}
                            <span className={`font-mono font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                              {col.name}
                            </span>
                          </div>
                          <span className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {col.type}
                          </span>
                        </div>
                        {col.fk && (
                          <div className="text-[10px] text-blue-600 mt-1">
                            FK → {col.fk}
                          </div>
                        )}
                        {col.unique && (
                          <div className="text-[10px] text-purple-600 mt-1">
                            UNIQUE
                          </div>
                        )}
                        {col.indexed && (
                          <div className="text-[10px] text-green-600 mt-1">
                            INDEX
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Relationships */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Relations entre les tables
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {relationships.map((rel, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-lg ${
                    darkMode ? 'bg-gray-900' : 'bg-gray-50'
                  }`}
                >
                  <span className={`font-mono text-sm ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    {rel.from}
                  </span>
                  <LinkIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-500 font-semibold">
                    {rel.label}
                  </span>
                  <LinkIcon className="w-4 h-4 text-gray-400" />
                  <span className={`font-mono text-sm ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                    {rel.to}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SQL Examples */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Exemples de requêtes SQL
          </h3>
        </div>
        <div className="p-6 space-y-4">
          {[
            {
              title: 'Créer la table sensor_readings avec index',
              sql: `CREATE TABLE sensor_readings (
  id BIGSERIAL PRIMARY KEY,
  device_id BIGINT REFERENCES devices(id),
  timestamp TIMESTAMP NOT NULL,
  temperature DECIMAL(4,2),
  spo2 INT,
  heart_rate INT,
  humidity INT,
  motion DECIMAL(5,2),
  signal_quality VARCHAR(20)
);

CREATE INDEX idx_readings_device_time 
ON sensor_readings(device_id, timestamp DESC);`
            },
            {
              title: 'Récupérer les dernières mesures avec alertes',
              sql: `SELECT 
  sr.timestamp,
  sr.temperature,
  sr.spo2,
  sr.heart_rate,
  a.type as alert_type,
  a.severity
FROM sensor_readings sr
LEFT JOIN alerts a ON a.device_id = sr.device_id 
  AND a.created_at >= sr.timestamp - INTERVAL '1 minute'
WHERE sr.device_id = 1
ORDER BY sr.timestamp DESC
LIMIT 100;`
            },
            {
              title: 'Calculer la baseline d\'un bébé',
              sql: `UPDATE profiles p
SET 
  baseline_temp = (
    SELECT AVG(temperature) 
    FROM sensor_readings sr
    JOIN devices d ON d.id = sr.device_id
    WHERE d.baby_id = p.baby_id
    AND sr.timestamp > NOW() - INTERVAL '7 days'
  ),
  baseline_spo2 = (
    SELECT AVG(spo2)
    FROM sensor_readings sr
    JOIN devices d ON d.id = sr.device_id
    WHERE d.baby_id = p.baby_id
    AND sr.timestamp > NOW() - INTERVAL '7 days'
  ),
  updated_at = NOW()
WHERE p.baby_id = 1;`
            }
          ].map((example, idx) => (
            <div key={idx}>
              <div className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {example.title}
              </div>
              <div className={`${darkMode ? 'bg-gray-950' : 'bg-gray-900'} rounded-lg p-4 overflow-x-auto`}>
                <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">
                  {example.sql}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
