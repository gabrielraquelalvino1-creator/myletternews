import React, { useState } from 'react';
import { UserProfile } from '../types';
import { saveUserProfile } from '../lib/firebase';
import { compressImage } from '../lib/storageHelper';
import {
  User,
  Mail,
  Building,
  MapPin,
  QrCode,
  Phone,
  Instagram,
  Upload,
  Save,
  CheckCircle2,
  LogOut,
  ShieldCheck,
  Sparkles,
  Camera,
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onLogout: () => void;
}

export const UserProfileManager: React.FC<Props> = ({
  profile,
  onUpdateProfile,
  onLogout,
}) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (field: keyof UserProfile, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSaving(true);
      const compressedUrl = await compressImage(file, 400, 0.85);
      const updated = {
        ...formData,
        logoUrl: compressedUrl,
        updatedAt: new Date().toISOString(),
      };
      setFormData(updated);
      await saveUserProfile(updated);
      onUpdateProfile(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error uploading avatar:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = {
        ...formData,
        updatedAt: new Date().toISOString(),
      };
      await saveUserProfile(updated);
      onUpdateProfile(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving profile:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-serif flex items-center gap-2">
            <User className="w-7 h-7 text-blue-600" />
            Configurações da Conta & Perfil
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Gerencie suas informações pessoais, foto de perfil e padrões para novos relatórios.
          </p>
        </div>

        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs transition shadow-sm self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair da Conta</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Perfil e preferências salvos com sucesso no Firebase!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Profile Card & Avatar */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Dados da Conta
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar Circle */}
            <div className="relative group shrink-0">
              <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-slate-200 overflow-hidden flex items-center justify-center text-slate-400 shadow-inner">
                {formData.logoUrl ? (
                  <img
                    src={formData.logoUrl}
                    alt={formData.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-10 h-10 text-slate-400" />
                )}
              </div>
              <label
                htmlFor="avatar-upload-input"
                className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full shadow-md cursor-pointer hover:bg-blue-700 transition active:scale-95"
              >
                <Camera className="w-4 h-4" />
              </label>
              <input
                id="avatar-upload-input"
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>

            {/* Account Details Inputs */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Seu Nome
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  E-mail de Acesso (Login)
                </label>
                <input
                  type="email"
                  disabled
                  value={formData.email}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-xs cursor-not-allowed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Missionary Defaults */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
            <Building className="w-4 h-4 text-amber-500" />
            Valores Padrão para Novos Relatórios
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nome do Missionário / Família
              </label>
              <input
                type="text"
                value={formData.defaultMissionaryName}
                onChange={(e) => handleChange('defaultMissionaryName', e.target.value)}
                placeholder="Ex: Pr. João Silva & Família"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Localização do Campo
              </label>
              <input
                type="text"
                value={formData.defaultLocation}
                onChange={(e) => handleChange('defaultLocation', e.target.value)}
                placeholder="Ex: Manaus - AM (Tribos da Amazônia)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Chave PIX
              </label>
              <input
                type="text"
                value={formData.defaultPixKey}
                onChange={(e) => handleChange('defaultPixKey', e.target.value)}
                placeholder="E-mail, CPF ou Telefone"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Titular do PIX
              </label>
              <input
                type="text"
                value={formData.defaultPixName}
                onChange={(e) => handleChange('defaultPixName', e.target.value)}
                placeholder="Ex: João da Silva"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                E-mail de Contato
              </label>
              <input
                type="email"
                value={formData.defaultContactEmail}
                onChange={(e) => handleChange('defaultContactEmail', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                WhatsApp / Telefone
              </label>
              <input
                type="text"
                value={formData.defaultContactPhone}
                onChange={(e) => handleChange('defaultContactPhone', e.target.value)}
                placeholder="(00) 90000-0000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Instagram (@usuario)
              </label>
              <input
                type="text"
                value={formData.defaultSocialInstagram}
                onChange={(e) => handleChange('defaultSocialInstagram', e.target.value)}
                placeholder="@missaonocampo"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Cor Principal do Template
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={formData.defaultPrimaryColor || '#1e3a8a'}
                  onChange={(e) => handleChange('defaultPrimaryColor', e.target.value)}
                  className="w-10 h-10 rounded-lg cursor-pointer border border-slate-300 p-0.5"
                />
                <input
                  type="text"
                  value={formData.defaultPrimaryColor || '#1e3a8a'}
                  onChange={(e) => handleChange('defaultPrimaryColor', e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition shadow-lg active:scale-95 disabled:opacity-50"
          >
            {saving ? (
              <Sparkles className="w-4 h-4 animate-spin text-amber-300" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>Salvar Alterações do Perfil</span>
          </button>
        </div>
      </form>
    </div>
  );
};
