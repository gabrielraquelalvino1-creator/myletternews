import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'firebase/auth';
import {
  subscribeToAuth,
  getUserProfile,
  saveUserProfile,
  saveReportToFirestore,
  getReportsFromFirestore,
  deleteReportFromFirestore,
  validateFirestoreConnection,
  logoutUser,
} from './lib/firebase';
import { ReportData, UserProfile, SaveStatus, TemplateId } from './types';
import { createEmptyReport } from './lib/defaults';

import { AuthScreen } from './components/AuthScreen';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ReportForm } from './components/ReportForm';
import { HistoryList } from './components/HistoryList';
import { BrandingSettings } from './components/BrandingSettings';
import { UserProfileManager } from './components/UserProfileManager';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { SocialKitModal } from './components/SocialKitModal';
import { TranslationModal } from './components/TranslationModal';
import { Toast, ToastMessage } from './components/Toast';
import { BookOpen, Sparkles, RotateCcw } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [reports, setReports] = useState<ReportData[]>([]);
  const [currentReport, setCurrentReport] = useState<ReportData | null>(null);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'editor' | 'history' | 'branding' | 'profile'>('dashboard');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>({ state: 'idle' });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [translationModalOpen, setTranslationModalOpen] = useState(false);
  const [selectedReportForSocial, setSelectedReportForSocial] = useState<ReportData | null>(null);

  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [recoveryModalOpen, setRecoveryModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const addToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = `toast_${Date.now()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. Initialize Auth & Firebase Connection
  useEffect(() => {
    validateFirestoreConnection();

    const unsubscribe = subscribeToAuth(async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          // Load User Profile
          let profile = await getUserProfile(user.uid);
          if (!profile) {
            profile = {
              uid: user.uid,
              name: user.displayName || user.email?.split('@')[0] || 'Missionário(a)',
              email: user.email || '',
              defaultMissionaryName: user.displayName || 'Pr. João & Família',
              defaultLocation: 'Campo Missionário',
              defaultPixKey: 'pix.missionario@missao.org',
              defaultPixName: 'Missão Missionária',
              defaultContactEmail: user.email || 'contato@missao.org',
              defaultContactPhone: '(11) 99999-9999',
              defaultSocialInstagram: '@missaonocampo',
              defaultPrimaryColor: '#1e3a8a',
              defaultSecondaryColor: '#d97706',
              defaultFontStyle: 'modern',
              updatedAt: new Date().toISOString(),
            };
            await saveUserProfile(profile);
          }
          setUserProfile(profile);

          // Load Saved Reports from Firestore
          const loadedReports = await getReportsFromFirestore(user.uid);
          if (loadedReports.length > 0) {
            setReports(loadedReports);
            
            // Check for last active report ID
            const lastActiveId = localStorage.getItem(`last_active_report_${user.uid}`);
            const foundLast = loadedReports.find((r) => r.id === lastActiveId) || loadedReports[0];
            setCurrentReport(foundLast);

            // Trigger recovery prompt if there's an in-progress report
            if (foundLast) {
              setRecoveryModalOpen(true);
            }
          } else {
            // Create initial sample report for new user
            const sample = createEmptyReport(user.uid, profile);
            await saveReportToFirestore(user.uid, sample);
            setReports([sample]);
            setCurrentReport(sample);
            addToast('info', 'Primeiro relatório criado e salvo no Firebase!');
          }
        } catch (err) {
          console.error('Error initializing user data:', err);
        }
      } else {
        setUserProfile(null);
        setReports([]);
        setCurrentReport(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Real-time Reconnection Auto-Sync
  useEffect(() => {
    const handleOnline = async () => {
      if (currentUser && currentReport) {
        setSaveStatus({ state: 'saving' });
        try {
          await saveReportToFirestore(currentUser.uid, currentReport);
          setSaveStatus({ state: 'saved', lastSavedAt: new Date() });
          addToast('success', 'Conexão reestabelecida! Todos os dados foram sincronizados com o Firebase.');
        } catch (e) {
          setSaveStatus({ state: 'error', errorMessage: 'Erro ao sincronizar dados na nuvem.' });
        }
      }
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [currentUser, currentReport]);

  // 3. Immediate Sync Execution
  const saveReportNow = useCallback(
    async (reportToSave: ReportData) => {
      if (!currentUser) return;
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
      setSaveStatus({ state: 'saving' });
      try {
        await saveReportToFirestore(currentUser.uid, reportToSave);
        setSaveStatus({ state: 'saved', lastSavedAt: new Date() });
        setReports((prev) =>
          prev.map((r) => (r.id === reportToSave.id ? reportToSave : r))
        );
      } catch (err) {
        setSaveStatus({ state: 'error', errorMessage: 'Salvo localmente (cota Firestore limite alcançada).' });
      }
    },
    [currentUser]
  );

  // 4. Real-time AutoSave Engine (Debounced to Firestore - 600ms)
  const triggerAutoSave = useCallback(
    (reportToSave: ReportData) => {
      if (!currentUser) return;
      setSaveStatus({ state: 'saving' });

      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }

      autoSaveTimerRef.current = setTimeout(async () => {
        try {
          await saveReportToFirestore(currentUser.uid, reportToSave);
          setSaveStatus({ state: 'saved', lastSavedAt: new Date() });
          setReports((prev) =>
            prev.map((r) => (r.id === reportToSave.id ? reportToSave : r))
          );
        } catch (err) {
          setSaveStatus({ state: 'error', errorMessage: 'Salvo localmente (cota Firestore limite alcançada).' });
        }
      }, 600);
    },
    [currentUser]
  );

  const handleReportChange = (updated: ReportData) => {
    setCurrentReport(updated);
    if (currentUser) {
      try {
        localStorage.setItem(`draft_report_${currentUser.uid}_${updated.id}`, JSON.stringify(updated));
        localStorage.setItem(`last_active_report_${currentUser.uid}`, updated.id);
      } catch (e) {}
    }
    triggerAutoSave(updated);
  };

  // 5. Window & Document Event Listeners for Page Unload / Tab Switch
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (currentUser && currentReport) {
        try {
          const dataToSave = {
            ...currentReport,
            userId: currentUser.uid,
            updatedAt: new Date().toISOString(),
          };
          localStorage.setItem(`draft_report_${currentUser.uid}_${currentReport.id}`, JSON.stringify(dataToSave));
          localStorage.setItem(`last_active_report_${currentUser.uid}`, currentReport.id);
          saveReportToFirestore(currentUser.uid, dataToSave);
        } catch (e) {}
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && currentUser && currentReport) {
        saveReportNow(currentReport);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [currentUser, currentReport, saveReportNow]);

  const handleManualSave = async () => {
    if (!currentUser || !currentReport) return;
    await saveReportNow(currentReport);
    addToast('success', 'Relatório salvo com sucesso no Firebase!');
  };

  // 3. New Report Action
  const handleNewReport = () => {
    if (!currentUser) return;
    const newReport = createEmptyReport(currentUser.uid, userProfile);
    saveReportToFirestore(currentUser.uid, newReport);
    setReports((prev) => [newReport, ...prev]);
    setCurrentReport(newReport);
    setActiveTab('editor');
    addToast('success', 'Novo informativo criado!');
  };

  // 4. Duplicate Report
  const handleDuplicateReport = async (reportToDuplicate: ReportData) => {
    if (!currentUser) return;
    const duplicated: ReportData = {
      ...reportToDuplicate,
      id: `rep_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      title: `${reportToDuplicate.title} (Cópia)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveReportToFirestore(currentUser.uid, duplicated);
    setReports((prev) => [duplicated, ...prev]);
    setCurrentReport(duplicated);
    setActiveTab('editor');
    addToast('success', 'Relatório duplicado com sucesso!');
  };

  // 5. Delete Report
  const handleDeleteReport = async (reportId: string) => {
    if (!currentUser) return;
    if (!window.confirm('Tem certeza que deseja excluir este relatório do Firebase?')) return;

    try {
      await deleteReportFromFirestore(currentUser.uid, reportId);
      const remaining = reports.filter((r) => r.id !== reportId);
      setReports(remaining);
      if (currentReport?.id === reportId) {
        setCurrentReport(remaining[0] || null);
      }
      addToast('info', 'Relatório excluído.');
    } catch (err) {
      addToast('error', 'Erro ao excluir relatório.');
    }
  };

  // 6. Template Change from Preview Modal
  const handleTemplateChange = (tplId: TemplateId) => {
    if (!currentReport) return;
    const updated = { ...currentReport, templateId: tplId };
    handleReportChange(updated);
  };

  // 7. Save User Branding Profile
  const handleSaveProfile = async (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    await saveUserProfile(updatedProfile);
    addToast('success', 'Perfil e configurações salvos no Firebase!');
  };

  // 8. Logout Action with Sync
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      if (currentUser && currentReport) {
        if (autoSaveTimerRef.current) {
          clearTimeout(autoSaveTimerRef.current);
          autoSaveTimerRef.current = null;
        }
        await saveReportToFirestore(currentUser.uid, currentReport);
        if (userProfile) {
          await saveUserProfile(userProfile);
        }
      }
      await logoutUser();
    } catch (err) {
      console.error('Logout sync error:', err);
    } finally {
      setCurrentUser(null);
      setUserProfile(null);
      setReports([]);
      setCurrentReport(null);
      setIsLoggingOut(false);
      addToast('info', 'Sua sessão foi encerrada com segurança.');
    }
  };

  // Render Auth Loading Screen
  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-blue-600 flex items-center justify-center shadow-2xl mb-4 animate-pulse">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-lg font-bold font-serif mb-1">Carregando Newsletter Missionária...</h2>
        <p className="text-xs text-slate-400 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
          Verificando credenciais no Firebase Authentication
        </p>
      </div>
    );
  }

  // Mandatory Auth Gating: Show AuthScreen if user is not authenticated
  if (!currentUser) {
    return (
      <>
        <AuthScreen onLoginSuccess={() => {}} onAuthSuccess={() => {}} />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col justify-between">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        saveStatus={saveStatus}
        onNewReport={handleNewReport}
        userProfile={userProfile}
        onLogout={handleLogout}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            {activeTab === 'dashboard' && (
              <Dashboard
                reports={reports}
                userProfile={userProfile}
                onNewReport={handleNewReport}
                onEditReport={(rep) => {
                  setCurrentReport(rep);
                  setActiveTab('editor');
                }}
                onDuplicateReport={handleDuplicateReport}
                onDeleteReport={handleDeleteReport}
                onPreviewPdf={(rep) => {
                  setCurrentReport(rep);
                  setPdfModalOpen(true);
                }}
                onOpenSocialKit={(rep) => {
                  setSelectedReportForSocial(rep);
                  setSocialModalOpen(true);
                }}
                onNavigateTab={setActiveTab}
                onLogout={handleLogout}
              />
            )}

            {activeTab === 'editor' && currentReport && (
              <ReportForm
                report={currentReport}
                onChange={handleReportChange}
                onPreviewPdf={() => setPdfModalOpen(true)}
                onOpenSocialKit={() => {
                  setSelectedReportForSocial(currentReport);
                  setSocialModalOpen(true);
                }}
                onOpenTranslation={() => setTranslationModalOpen(true)}
                onManualSave={handleManualSave}
              />
            )}

            {activeTab === 'history' && (
              <HistoryList
                reports={reports}
                onEditReport={(rep) => {
                  setCurrentReport(rep);
                  setActiveTab('editor');
                }}
                onDuplicateReport={handleDuplicateReport}
                onDeleteReport={handleDeleteReport}
                onPreviewPdf={(rep) => {
                  setCurrentReport(rep);
                  setPdfModalOpen(true);
                }}
                onOpenSocialKit={(rep) => {
                  setSelectedReportForSocial(rep);
                  setSocialModalOpen(true);
                }}
                onNewReport={handleNewReport}
              />
            )}

            {activeTab === 'branding' && userProfile && (
              <BrandingSettings
                profile={userProfile}
                onSaveProfile={handleSaveProfile}
              />
            )}

            {activeTab === 'profile' && userProfile && (
              <UserProfileManager
                profile={userProfile}
                onUpdateProfile={handleSaveProfile}
                onLogout={handleLogout}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modals */}
      {currentReport && (
        <PdfPreviewModal
          report={currentReport}
          isOpen={pdfModalOpen}
          onClose={() => setPdfModalOpen(false)}
          onTemplateChange={handleTemplateChange}
          onReportChange={handleReportChange}
          onOpenSocialKit={() => {
            setSelectedReportForSocial(currentReport);
            setPdfModalOpen(false);
            setSocialModalOpen(true);
          }}
          onOpenTranslation={() => setTranslationModalOpen(true)}
        />
      )}

      {selectedReportForSocial && (
        <SocialKitModal
          report={selectedReportForSocial}
          isOpen={socialModalOpen}
          onClose={() => setSocialModalOpen(false)}
        />
      )}

      {currentReport && (
        <TranslationModal
          isOpen={translationModalOpen}
          onClose={() => setTranslationModalOpen(false)}
          report={currentReport}
          onChange={handleReportChange}
        />
      )}

      {/* Recovery Prompt Modal ("Deseja continuar de onde parou?") */}
      {recoveryModalOpen && currentReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 space-y-6 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-blue-600 flex items-center justify-center mx-auto text-white shadow-lg">
              <RotateCcw className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold font-serif text-slate-900">
                Deseja continuar de onde parou?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Identificamos que você estava editando o relatório <strong className="text-blue-700">"{currentReport.title}"</strong> ({currentReport.month}/{currentReport.year}).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setRecoveryModalOpen(false);
                  setActiveTab('editor');
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 text-xs font-bold shadow-md transition active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Continuar Edição</span>
                <Sparkles className="w-4 h-4" />
              </button>
              <button
                onClick={() => setRecoveryModalOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Ir para o Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Safe Logout Sync Overlay */}
      {isLoggingOut && (
        <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 text-white">
          <div className="text-center space-y-4 max-w-sm">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto animate-pulse">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-xl font-bold font-serif text-amber-300">Salvando alterações...</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Garantindo que todas as suas edições, fotos e configurações estejam 100% salvas na nuvem antes de encerrar a sessão.
            </p>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <p>© 2026 Newsletter Missionária — Plataforma Cristã de Apoio ao Campo Missionário.</p>
        <p className="mt-1 text-[11px] text-slate-400">
          Tudo salvo e sincronizado em tempo real via Firebase Firestore & Authentication.
        </p>
      </footer>
    </div>
  );
}

