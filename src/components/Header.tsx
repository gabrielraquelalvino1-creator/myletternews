import React, { useState } from 'react';
import {
  BookOpen,
  LayoutDashboard,
  FilePlus,
  History,
  Palette,
  CloudCheck,
  RefreshCw,
  AlertTriangle,
  FileText,
  User,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { SaveStatus, UserProfile } from '../types';
import { isFirestoreQuotaExceeded } from '../lib/firebase';

interface HeaderProps {
  activeTab: 'dashboard' | 'editor' | 'history' | 'branding' | 'profile';
  setActiveTab: (tab: 'dashboard' | 'editor' | 'history' | 'branding' | 'profile') => void;
  saveStatus: SaveStatus;
  onNewReport: () => void;
  userProfile: UserProfile | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  saveStatus,
  onNewReport,
  userProfile,
  onLogout,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40 shadow-lg border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-blue-600 flex items-center justify-center shadow-md">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg tracking-tight text-white font-serif">
                  Informativo Missionário
                </h1>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded border border-amber-500/30">
                  Cloud PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Plataforma com Persistência Total no Firebase
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('editor')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'editor'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Editor
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'history'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              Meus Relatórios
            </button>

            <button
              onClick={() => setActiveTab('branding')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'branding'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              Identidade Visual
            </button>
          </nav>

          {/* Save Status, User Profile & Actions */}
          <div className="flex items-center gap-3">
            {/* AutoSave Indicator with strict user-specified labels */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-[11px] font-semibold border border-slate-700 shadow-inner">
              {saveStatus.state === 'saving' && (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                  <span className="text-amber-300">Salvando...</span>
                </>
              )}
              {(saveStatus.state === 'saved' || saveStatus.state === 'idle') && (
                <>
                  <CloudCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">
                    {isFirestoreQuotaExceeded()
                      ? 'Salvo no navegador'
                      : 'Salvo na nuvem'}
                  </span>
                </>
              )}
              {saveStatus.state === 'error' && (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
                  <span className="text-rose-300">Erro ao salvar na nuvem</span>
                </>
              )}
            </div>

            {/* New Report Button */}
            <button
              onClick={onNewReport}
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-md active:scale-95"
            >
              <FilePlus className="w-4 h-4" />
              <span className="hidden sm:inline">Novo Relatório</span>
            </button>

            {/* User Profile Dropdown / Logout */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen((v) => !v)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-800 transition border border-slate-700/80 text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-xs overflow-hidden shrink-0">
                  {userProfile?.logoUrl ? (
                    <img src={userProfile.logoUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span>{(userProfile?.name || 'M')[0].toUpperCase()}</span>
                  )}
                </div>
                <div className="hidden md:block pr-1">
                  <p className="text-xs font-bold text-slate-100 truncate max-w-[120px]">
                    {userProfile?.name || 'Missionário'}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate max-w-[120px]">
                    {userProfile?.email}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
              </button>

              {profileDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl py-2 z-50 text-xs"
                  onClick={() => setProfileDropdownOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-slate-700">
                    <p className="font-bold text-slate-100">{userProfile?.name || 'Missionário'}</p>
                    <p className="text-[10px] text-slate-400">{userProfile?.email}</p>
                  </div>

                  <button
                    onClick={() => setActiveTab('profile')}
                    className="w-full text-left px-4 py-2 hover:bg-slate-700 text-slate-200 flex items-center gap-2 transition"
                  >
                    <User className="w-4 h-4 text-blue-400" />
                    <span>Meu Perfil & Conta</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('history')}
                    className="w-full text-left px-4 py-2 hover:bg-slate-700 text-slate-200 flex items-center gap-2 transition"
                  >
                    <History className="w-4 h-4 text-amber-400" />
                    <span>Meus Relatórios</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('branding')}
                    className="w-full text-left px-4 py-2 hover:bg-slate-700 text-slate-200 flex items-center gap-2 transition"
                  >
                    <Palette className="w-4 h-4 text-purple-400" />
                    <span>Identidade Visual</span>
                  </button>

                  <div className="border-t border-slate-700 my-1" />

                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 hover:bg-rose-500/20 text-rose-400 flex items-center gap-2 font-bold transition"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sair da Conta</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

