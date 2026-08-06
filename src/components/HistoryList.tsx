import React, { useState } from 'react';
import { ReportData } from '../types';
import {
  Search,
  FileDown,
  Share2,
  Edit,
  Copy,
  Trash2,
  Calendar,
  Image as ImageIcon,
  BookOpen,
  Layout,
  Clock,
  PlusCircle,
} from 'lucide-react';

interface Props {
  reports: ReportData[];
  onEditReport: (report: ReportData) => void;
  onDuplicateReport: (report: ReportData) => void;
  onDeleteReport: (reportId: string) => void;
  onPreviewPdf: (report: ReportData) => void;
  onOpenSocialKit: (report: ReportData) => void;
  onNewReport: () => void;
}

export const HistoryList: React.FC<Props> = ({
  reports,
  onEditReport,
  onDuplicateReport,
  onDeleteReport,
  onPreviewPdf,
  onOpenSocialKit,
  onNewReport,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('todos');

  const monthsList = [
    'todos',
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ];

  const filteredReports = reports.filter((rep) => {
    const matchSearch =
      rep.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.missionaryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.location?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchMonth = selectedMonth === 'todos' || rep.month === selectedMonth;

    return matchSearch && matchMonth;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold font-serif text-slate-900">
            Meus Relatórios Missionários
          </h2>
          <p className="text-xs text-slate-500">
            Histórico completo sincronizado em tempo real no Firebase.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Month Selector */}
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {monthsList.map((m) => (
              <option key={m} value={m}>
                {m === 'todos' ? 'Todos os Meses' : m}
              </option>
            ))}
          </select>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por título ou campo..."
              className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs w-48 sm:w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            onClick={onNewReport}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Novo</span>
          </button>
        </div>
      </div>

      {/* Reports Grid */}
      {filteredReports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((rep) => {
            const coverImage = rep.coverPhotoUrl || rep.photos?.[0]?.url;
            const createdDateStr = rep.createdAt
              ? new Date(rep.createdAt).toLocaleDateString('pt-BR')
              : 'Recente';
            const updatedDateStr = rep.updatedAt
              ? new Date(rep.updatedAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : createdDateStr;

            return (
              <div
                key={rep.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition flex flex-col justify-between overflow-hidden group"
              >
                {/* Cover Thumbnail */}
                <div className="relative h-44 bg-slate-900 overflow-hidden">
                  {coverImage ? (
                    <img
                      src={coverImage}
                      alt={rep.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-slate-900 to-blue-900 text-slate-400 gap-2 p-4 text-center">
                      <BookOpen className="w-8 h-8 text-amber-400" />
                      <span className="text-xs font-serif text-slate-300 font-bold">{rep.title}</span>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 border border-slate-700 shadow-md">
                      {rep.month} {rep.year}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-600/90 text-white backdrop-blur-md uppercase tracking-wider shadow-md">
                      {rep.templateId?.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                {/* Report Content Details */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-bold text-base text-slate-900 font-serif leading-snug group-hover:text-blue-600 transition">
                      {rep.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {rep.subtitle || rep.overview || 'Informativo das bênçãos no campo missionário.'}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 font-semibold text-slate-600">
                        <ImageIcon className="w-3.5 h-3.5 text-blue-500" /> {rep.photos?.length || 0} fotos salvas
                      </span>
                      <span className="flex items-center gap-1">
                        <Layout className="w-3.5 h-3.5 text-purple-500" /> {rep.fontStyle || 'Padrão'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-400 text-[10px]">
                      <span>Criado: {createdDateStr}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-500" /> Modificado: {updatedDateStr}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onPreviewPdf(rep)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition shadow-xs active:scale-95"
                      title="Gerar / Exportar PDF"
                    >
                      <FileDown className="w-3.5 h-3.5" /> PDF
                    </button>
                    <button
                      onClick={() => onOpenSocialKit(rep)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-600 text-xs font-bold transition shadow-xs active:scale-95"
                      title="Exportar Imagens Redes Sociais"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Redes
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditReport(rep)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-xl transition"
                      title="Editar Relatório"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDuplicateReport(rep)}
                      className="p-2 text-slate-600 hover:bg-slate-200 rounded-xl transition"
                      title="Duplicar Relatório"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteReport(rep.id)}
                      className="p-2 text-rose-600 hover:bg-rose-100 rounded-xl transition"
                      title="Excluir Relatório"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 text-slate-500 space-y-3 shadow-sm">
          <BookOpen className="w-12 h-12 mx-auto text-slate-300" />
          <p className="font-bold text-slate-800 text-base font-serif">Nenhum relatório encontrado</p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Não encontramos nenhum relatório para os filtros selecionados. Crie seu relatório mensal para salvar no Firebase.
          </p>
          <button
            onClick={onNewReport}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition shadow"
          >
            <PlusCircle className="w-4 h-4" />
            Criar Novo Relatório
          </button>
        </div>
      )}
    </div>
  );
};

