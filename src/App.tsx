import { useState } from 'react';
import { BarChart3, Users, TrendingUp, Calendar, Filter } from 'lucide-react';
import StatsCard from './components/StatsCard';
import BarChart from './components/BarChart';
import PieChart from './components/PieChart';
import ResponsesTable from './components/ResponsesTable';
import { mockData } from './data/mockData';

function App() {
  const [dateFilter, setDateFilter] = useState('all');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Dashboard de Satisfação - ANH Eng.
          </h1>
          <p className="text-slate-600">
            Análise completa das respostas do formulário de satisfação de clientes
          </p>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              dateFilter === 'all'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
            onClick={() => setDateFilter('all')}
          >
            <Filter className="w-4 h-4" />
            Todos
          </button>
          {/* <button
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              dateFilter === '7d'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
            onClick={() => setDateFilter('7d')}
          >
            <Calendar className="w-4 h-4" />
            Últimos 7 dias
          </button>
          <button
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              dateFilter === '30d'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
            onClick={() => setDateFilter('30d')}
          >
            <Calendar className="w-4 h-4" />
            Últimos 30 dias
          </button> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total de Respostas"
            value={mockData.totalResponses}
            icon={<Users className="w-6 h-6" />}
            trend="+12%"
            color="blue"
          />
          <StatsCard
            title="NPS Médio"
            value="8.1"
            icon={<TrendingUp className="w-6 h-6" />}
            trend="+5%"
            color="green"
          />
          <StatsCard
            title="Taxa de Conclusão"
            value="94%"
            icon={<BarChart3 className="w-6 h-6" />}
            trend="+3%"
            color="blue"
          />
          <StatsCard
            title="Respostas Hoje"
            value="23"
            icon={<Calendar className="w-6 h-4" />}
            trend="+8%"
            color="orange"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Clareza das Informações
            </h3>
            <PieChart data={mockData.clarityData} />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Compreensão de Riscos e Impactos
            </h3>
            <BarChart data={mockData.understandingRisksData} color="blue" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Segurança com a Entrega
            </h3>
            <PieChart data={mockData.securityData} />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Ajuda na Tomada de Decisão
            </h3>
            <BarChart data={mockData.decisionHelpData} color="green" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Clareza dos Próximos Passos
            </h3>
            <PieChart data={mockData.nextStepsData} />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Compreensão de Consequências
            </h3>
            <BarChart data={mockData.consequencesData} color="orange" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Confiança Técnica nas Orientações
            </h3>
            <PieChart data={mockData.trustData} colors={['#10b981', '#3b82f6', '#f59e0b', '#ef4444']} />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Responsabilidade em Proteger
            </h3>
            <BarChart data={mockData.responsibilityData} color="green" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Cumprimento de Prazos
            </h3>
            <BarChart data={mockData.deadlineData} color="blue" />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Comunicação de Mudanças
            </h3>
            <PieChart data={mockData.communicationData} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Surpresas Negativas
            </h3>
            <BarChart data={mockData.surpriseData} color="red" />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Classificação NPS
            </h3>
            <PieChart data={mockData.npsData} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Respostas por Setor
            </h3>
            <BarChart data={mockData.sectorData} color="purple" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Respostas Recentes
          </h3>
          <ResponsesTable data={mockData.recentResponses} />
        </div>
      </div>
    </div>
  );
}

export default App;
