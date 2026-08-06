import React from 'react';
import { ReportData, UserProfile } from '../types';
import {
  FileText,
  Image as ImageIcon,
  BookOpen,
  PlusCircle,
  FileDown,
  Clock,
  Share2,
  Trash2,
  Copy,
  Edit,
  Sparkles,
  User,
  Palette,
  LogOut,
  FolderOpen,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface Props {
  reports: ReportData[];
  userProfile: UserProfile | null;
  onNewReport: () => void;
  onEditReport: (report: ReportData) => void;
  onDuplicateReport: (report: ReportData) => void;
  onDeleteReport: (reportId: string) => void;
  onPreviewPdf: (report: ReportData) => void;
  onOpenSocialKit: (report: ReportData) => void;
  onNavigateTab: (tab: 'dashboard' | 'editor' | 'history' | 'branding' | 'profile') => void;
  onLogout: () => void;
}

export const Dashboard: React.FC<Props> = ({
  reports,
  userProfile,
  onNewReport,
  onEditReport,
  onDuplicateReport,
  onDeleteReport,
  onPreviewPdf,
  onOpenSocialKit,
  onNavigateTab,
  onLogout,
}) => {
  const totalReports = reports.length;
  const totalPhotos = reports.reduce((acc, r) => acc + (r.photos?.length || 0), 0);

  const lastReport = reports[0];
  const userName = userProfile?.name || 'Missionário(a)';

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 max-w-2xl relative z-10">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Sincronizado no Firebase Cloud
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white tracking-tight">
            Bem-vindo(a), <span className="text-amber-400">{userName}</span>!
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Seu trabalho e fotos são salvos continuamente. Edite textos, adicione imagens do campo e gere relatórios profissionais sem perder nenhuma alteração.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 relative z-10 self-stretch sm:self-auto">
          <button
            onClick={onNewReport}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-5 py-3 rounded-2xl shadow-xl transition active:scale-95 text-xs whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Novo Relatório</span>
          </button>

          {lastReport && (
            <button
              onClick={() => onEditReport(lastReport)}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-3 rounded-2xl shadow-xl transition active:scale-95 text-xs whitespace-nowrap"
            >
              <Edit className="w-4 h-4" />
              <span>Continuar Último</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Access Dashboard Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <button
          onClick={onNewReport}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition text-left space-y-2 group active:scale-98"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition">Novo Relatório</p>
            <p className="text-[10px] text-slate-400">Criar boletim</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('history')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition text-left space-y-2 group active:scale-98"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <FolderOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition">Meus Relatórios</p>
            <p className="text-[10px] text-slate-400">{totalReports} salvos</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('branding')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition text-left space-y-2 group active:scale-98"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition">Identidade Visual</p>
            <p className="text-[10px] text-slate-400">Cores e Logo</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('profile')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition text-left space-y-2 group active:scale-98"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition">Meu Perfil</p>
            <p className="text-[10px] text-slate-400">Dados da conta</p>
          </div>
        </button>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-left space-y-2">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-xs text-slate-900">{totalPhotos} Fotos</p>
            <p className="text-[10px] text-slate-400">No banco do campo</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="bg-rose-50/60 hover:bg-rose-100/80 p-4 rounded-2xl border border-rose-200/60 shadow-sm transition text-left space-y-2 group active:scale-98"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
            <LogOut className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-xs text-rose-800">Sair da Conta</p>
            <p className="text-[10px] text-rose-500">Encerrar sessão</p>
          </div>
        </button>
      </div>

      {/* Recent Reports Section with Cover Thumbnails */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h3 className="text-xl font-bold font-serif text-slate-900">
              Relatórios Recentes
            </h3>
            <p className="text-xs text-slate-500">
              Acesse e edite rapidamente seus informativos armazenados no Firebase.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('history')}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            Ver todos ({totalReports}) <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {reports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.slice(0, 3).map((rep) => {
              const coverImg = rep.coverPhotoUrl || rep.photos?.[0]?.url;
              return (
                <div
                  key={rep.id}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group"
                >
                  {/* Thumbnail Banner */}
                  <div className="relative h-36 bg-slate-900">
                    {coverImg ? (
                      <img
                        src={coverImg}
                        alt={rep.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-slate-900 to-blue-900 text-slate-400 gap-1 p-3 text-center">
                        <BookOpen className="w-6 h-6 text-amber-400" />
                        <span className="text-xs font-serif text-slate-300 font-bold">{rep.title}</span>
                      </div>
                    )}
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900/80 text-amber-300 border border-slate-700 shadow-sm">
                      {rep.month} {rep.year}
                    </span>
                  </div>

                  <div className="p-4 space-y-2 flex-1">
                    <h4 className="font-bold text-sm text-slate-900 font-serif line-clamp-1">
                      {rep.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {rep.overview || 'Sem resumo cadastrado.'}
                    </p>
                  </div>

                  <div className="p-3 bg-white border-t border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onPreviewPdf(rep)}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold hover:bg-slate-800 transition"
                      >
                        PDF
                      </button>
                      <button
                        onClick={() => onOpenSocialKit(rep)}
                        className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-bold hover:bg-amber-600 transition"
                      >
                        Redes
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onEditReport(rep)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDuplicateReport(rep)}
                        className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg transition"
                        title="Duplicar"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteReport(rep.id)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        title="Excluir"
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
          <div className="text-center py-12 space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8" />
            </div>
            <h4 className="text-base font-bold text-slate-800 font-serif">Nenhum relatório cadastrado</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Comece agora a registrar os frutos do seu trabalho no campo missionário.
            </p>
            <button
              onClick={onNewReport}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              Criar Primeiro Relatório
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

