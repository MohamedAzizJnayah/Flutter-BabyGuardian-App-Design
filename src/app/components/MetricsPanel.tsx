import React from 'react';
import { 
  Activity, 
  Database, 
  Zap, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  TrendingUp,
  Server,
  Cpu,
  HardDrive
} from 'lucide-react';

interface MetricsPanelProps {
  darkMode: boolean;
}

export function MetricsPanel({ darkMode }: MetricsPanelProps) {
  const metrics = [
    {
      category: 'Performance',
      items: [
        { name: 'Latence moyenne MQTT', value: '45ms', icon: <Zap className="w-5 h-5" />, trend: '+5%', color: 'green' },
        { name: 'Temps de réponse API', value: '120ms', icon: <Clock className="w-5 h-5" />, trend: '-12%', color: 'green' },
        { name: 'Throughput', value: '1.2k msg/s', icon: <TrendingUp className="w-5 h-5" />, trend: '+18%', color: 'blue' }
      ]
    },
    {
      category: 'Infrastructure',
      items: [
        { name: 'CPU Gateway', value: '23%', icon: <Cpu className="w-5 h-5" />, trend: '+3%', color: 'yellow' },
        { name: 'Mémoire Services', value: '512MB', icon: <Server className="w-5 h-5" />, trend: '+8%', color: 'yellow' },
        { name: 'Stockage DB', value: '2.4GB', icon: <HardDrive className="w-5 h-5" />, trend: '+45%', color: 'purple' }
      ]
    },
    {
      category: 'Fiabilité',
      items: [
        { name: 'Disponibilité', value: '99.8%', icon: <CheckCircle className="w-5 h-5" />, trend: '0%', color: 'green' },
        { name: 'Alertes générées', value: '156', icon: <AlertTriangle className="w-5 h-5" />, trend: '-8%', color: 'orange' },
        { name: 'Devices actifs', value: '12', icon: <Activity className="w-5 h-5" />, trend: '+2', color: 'blue' }
      ]
    }
  ];

  const componentStats = [
    { name: 'Bracelet IoT', status: 'online', messages: '2.4k', errors: 0, uptime: '99.9%' },
    { name: 'MQTT Broker', status: 'online', messages: '2.4k', errors: 2, uptime: '99.8%' },
    { name: 'Sensor Service', status: 'online', messages: '2.4k', errors: 1, uptime: '99.9%' },
    { name: 'Alert Service', status: 'online', messages: '156', errors: 0, uptime: '100%' },
    { name: 'Profile Service', status: 'online', messages: '89', errors: 0, uptime: '100%' },
    { name: 'AI Service', status: 'online', messages: '156', errors: 3, uptime: '99.7%' },
    { name: 'API Gateway', status: 'online', messages: '3.8k', errors: 5, uptime: '99.6%' },
    { name: 'PostgreSQL', status: 'online', messages: '5.2k', errors: 0, uptime: '100%' }
  ];

  const colorMap: Record<string, string> = {
    green: 'text-green-500',
    blue: 'text-blue-500',
    yellow: 'text-yellow-500',
    orange: 'text-orange-500',
    purple: 'text-purple-500'
  };

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      {metrics.map((category, idx) => (
        <div key={idx}>
          <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {category.category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {category.items.map((item, itemIdx) => (
              <div
                key={itemIdx}
                className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-6 shadow-lg hover:shadow-xl transition-shadow`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={colorMap[item.color]}>
                    {item.icon}
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    item.trend.startsWith('+') 
                      ? 'bg-green-100 text-green-700'
                      : item.trend.startsWith('-')
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {item.trend}
                  </span>
                </div>
                <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {item.value}
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Component Status Table */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border shadow-lg overflow-hidden mt-8`}>
        <div className="px-6 py-4 border-b border-gray-700">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            État des composants
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={darkMode ? 'bg-gray-900' : 'bg-gray-50'}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Composant
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Status
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Messages/24h
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Erreurs
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Uptime
                </th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
              {componentStats.map((comp, idx) => (
                <tr key={idx} className={darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'}>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {comp.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                      {comp.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {comp.messages}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {comp.errors === 0 ? (
                      <span className="text-green-600">0</span>
                    ) : (
                      <span className="text-orange-600">{comp.errors}</span>
                    )}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {comp.uptime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
