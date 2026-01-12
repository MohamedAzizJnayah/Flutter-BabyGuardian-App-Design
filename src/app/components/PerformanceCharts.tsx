import React from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface PerformanceChartsProps {
  darkMode: boolean;
}

const latencyData = [
  { time: '00:00', mqtt: 45, api: 120, db: 35 },
  { time: '04:00', mqtt: 42, api: 115, db: 32 },
  { time: '08:00', mqtt: 48, api: 135, db: 38 },
  { time: '12:00', mqtt: 52, api: 145, db: 42 },
  { time: '16:00', mqtt: 50, api: 140, db: 40 },
  { time: '20:00', mqtt: 46, api: 125, db: 36 },
  { time: '23:59', mqtt: 44, api: 118, db: 34 }
];

const throughputData = [
  { time: '00:00', messages: 800 },
  { time: '04:00', messages: 450 },
  { time: '08:00', messages: 1200 },
  { time: '12:00', messages: 1400 },
  { time: '16:00', messages: 1350 },
  { time: '20:00', messages: 1100 },
  { time: '23:59', messages: 900 }
];

const alertsData = [
  { type: 'Fièvre', count: 45 },
  { type: 'Hypoxie', count: 12 },
  { type: 'Tachycardie', count: 23 },
  { type: 'Device Offline', count: 8 },
  { type: 'Batterie faible', count: 15 },
  { type: 'Faux positifs', count: 5 }
];

const resourceData = [
  { component: 'Gateway', cpu: 23, memory: 512 },
  { component: 'Sensor Service', cpu: 18, memory: 384 },
  { component: 'Alert Service', cpu: 15, memory: 256 },
  { component: 'Profile Service', cpu: 10, memory: 192 },
  { component: 'AI Service', cpu: 35, memory: 768 },
  { component: 'PostgreSQL', cpu: 28, memory: 1024 },
  { component: 'Keycloak', cpu: 20, memory: 512 }
];

const distributionData = [
  { name: 'MQTT Messages', value: 2400 },
  { name: 'HTTP Requests', value: 3800 },
  { name: 'WebSocket', value: 450 },
  { name: 'SSE Events', value: 156 }
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export function PerformanceCharts({ darkMode }: PerformanceChartsProps) {
  const chartColors = {
    grid: darkMode ? '#374151' : '#E5E7EB',
    text: darkMode ? '#9CA3AF' : '#6B7280',
    tooltip: darkMode ? '#1F2937' : '#FFFFFF',
    tooltipBorder: darkMode ? '#374151' : '#E5E7EB'
  };

  return (
    <div className="space-y-6">
      {/* Latency Over Time */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Latence moyenne par composant (ms)
          </h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Évolution sur 24 heures
          </p>
        </div>
        <div className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={latencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="time" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: chartColors.tooltip,
                  border: `1px solid ${chartColors.tooltipBorder}`,
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="mqtt" stroke="#3B82F6" strokeWidth={2} name="MQTT" />
              <Line type="monotone" dataKey="api" stroke="#10B981" strokeWidth={2} name="API Gateway" />
              <Line type="monotone" dataKey="db" stroke="#F59E0B" strokeWidth={2} name="PostgreSQL" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Throughput */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
          <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Débit (messages/heure)
            </h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={throughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis dataKey="time" stroke={chartColors.text} />
                <YAxis stroke={chartColors.text} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltip,
                    border: `1px solid ${chartColors.tooltipBorder}`,
                    borderRadius: '8px'
                  }}
                />
                <Area type="monotone" dataKey="messages" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Distribution */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
          <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Distribution des alertes
            </h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={alertsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {alertsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltip,
                    border: `1px solid ${chartColors.tooltipBorder}`,
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Resource Usage */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Utilisation des ressources par composant
          </h3>
        </div>
        <div className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={resourceData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="component" stroke={chartColors.text} angle={-45} textAnchor="end" height={100} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: chartColors.tooltip,
                  border: `1px solid ${chartColors.tooltipBorder}`,
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="cpu" fill="#3B82F6" name="CPU (%)" />
              <Bar dataKey="memory" fill="#10B981" name="Mémoire (MB)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Traffic Distribution */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Répartition du trafic réseau
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {distributionData.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
              >
                <div
                  className="w-3 h-3 rounded-full mb-2"
                  style={{ backgroundColor: COLORS[idx] }}
                />
                <div className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {item.name}
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {item.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics Summary */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-blue-100'} rounded-xl shadow-lg border`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Métriques clés - Résumé 24h
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Latence moyenne', value: '45ms', change: '-5%', positive: true },
              { label: 'Throughput total', value: '1.2k msg/s', change: '+18%', positive: true },
              { label: 'Taux d\'erreur', value: '0.12%', change: '-8%', positive: true },
              { label: 'Disponibilité', value: '99.8%', change: '0%', positive: true }
            ].map((metric, idx) => (
              <div key={idx} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                  {metric.label}
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                  {metric.value}
                </div>
                <div className={`text-xs ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change} vs hier
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
