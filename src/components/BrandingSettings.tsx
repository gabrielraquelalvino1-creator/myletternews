import React, { useState } from 'react';
import { UserProfile, FontStyle } from '../types';
import { compressImage } from '../lib/storageHelper';
import { Palette, Upload, Check, Save, Sparkles, User, CreditCard, Mail } from 'lucide-react';

interface Props {
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => Promise<void>;
}

export const BrandingSettings: React.FC<Props> = ({ profile, onSaveProfile }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (field: keyof UserProfile, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const compressed = await compressImage(file, 600, 600, 0.85);
      handleChange('logoUrl', compressed);
    } catch (err) {
      console.error('Error uploading logo:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveProfile(formData);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving profile:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold font-serif text-slate-900 flex items-center gap-2">
              <Palette className="w-5 h-5 text-blue-600" />
              Identidade Visual & Configurações Padrão
            </h2>
            <p className="text-xs text-slate-500">
              Configure sua paleta de cores, logo e dados de contato. Suas preferências serão aplicadas automaticamente em todos os novos relatórios.
            </p>
          </div>

          {/* Color Palette Picker */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-slate-800">Cores da Sua Missão / Ministério</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cor Principal (Destaques & Cabeçalho)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={formData.defaultPrimaryColor || '#1e3a8a'}
                    onChange={(e) => handleChange('defaultPrimaryColor', e.target.value)}
                    className="w-10 h-10 rounded border border-slate-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.defaultPrimaryColor || '#1e3a8a'}
                    onChange={(e) => handleChange('defaultPrimaryColor', e.target.value)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold uppercase w-32"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cor Secundária (Subtítulos & Detalhes)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={formData.defaultSecondaryColor || '#d97706'}
                    onChange={(e) => handleChange('defaultSecondaryColor', e.target.value)}
                    className="w-10 h-10 rounded border border-slate-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.defaultSecondaryColor || '#d97706'}
                    onChange={(e) => handleChange('defaultSecondaryColor', e.target.value)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold uppercase w-32"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Logo Upload */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-slate-800">Logo ou Emblema do Ministério</h3>
            <div className="flex items-center gap-6">
              {formData.logoUrl ? (
                <div className="w-20 h-20 rounded-xl border border-slate-200 overflow-hidden bg-slate-50 p-2 relative group">
                  <img src={formData.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                  <button
                    type="button"
                    onClick={() => handleChange('logoUrl', '')}
                    className="absolute inset-0 bg-black/60 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <div className="w-20 h-20 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400">
                  <Upload className="w-6 h-6" />
                </div>
              )}

              <div>
                <input
                  type="file"
                  accept="image/*,image/png,image/jpeg,image/webp"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="logo-upload-input"
                />
                <label
                  htmlFor="logo-upload-input"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-xs font-bold cursor-pointer transition"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Carregar Logo (Galeria / Arquivos)
                </label>
                <p className="text-[11px] text-slate-400 mt-1">
                  Selecione da galeria ou memória interna do dispositivo (PNG/JPG com fundo transparente).
                </p>
              </div>
            </div>
          </div>

          {/* Default Missionary Info */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="font-bold text-sm text-slate-800">Dados Padrão do Missionário</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Missionário / Família</label>
                <input
                  type="text"
                  value={formData.defaultMissionaryName || ''}
                  onChange={(e) => handleChange('defaultMissionaryName', e.target.value)}
                  placeholder="Ex: Pr. João & Família Missionária"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Local / Campo de Atuação</label>
                <input
                  type="text"
                  value={formData.defaultLocation || ''}
                  onChange={(e) => handleChange('defaultLocation', e.target.value)}
                  placeholder="Ex: Sertão do Nordeste / Comunidade Ribeirinha"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Chave PIX Padrão</label>
                <input
                  type="text"
                  value={formData.defaultPixKey || ''}
                  onChange={(e) => handleChange('defaultPixKey', e.target.value)}
                  placeholder="Ex: pix.missionario@missao.org"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Titular do PIX</label>
                <input
                  type="text"
                  value={formData.defaultPixName || ''}
                  onChange={(e) => handleChange('defaultPixName', e.target.value)}
                  placeholder="Ex: Missão Ide & Pregai"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Instagram (@)</label>
                <input
                  type="text"
                  value={formData.defaultSocialInstagram || ''}
                  onChange={(e) => handleChange('defaultSocialInstagram', e.target.value)}
                  placeholder="Ex: @missao_campo"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">E-mail de Contato</label>
                <input
                  type="email"
                  value={formData.defaultContactEmail || ''}
                  onChange={(e) => handleChange('defaultContactEmail', e.target.value)}
                  placeholder="Ex: contato@missao.org"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            {savedSuccess && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <Check className="w-4 h-4" /> Configurações salvas no Firestore!
              </span>
            )}
            <button
              type="submit"
              disabled={saving}
              className="ml-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition shadow-md active:scale-95 disabled:opacity-50"
            >
              {saving ? <Sparkles className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Salvando...' : 'Salvar Preferências'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
