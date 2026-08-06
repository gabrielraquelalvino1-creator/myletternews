import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ReportData } from '../../types';
import { SmartPhotoFrame } from '../SmartPhotoFrame';

interface SocialProps {
  data: ReportData;
  slideType: 'cover' | 'overview' | 'stats' | 'photo' | 'prayer' | 'story' | 'banner';
  slideIndex?: number;
}

export const SocialCardRenderers: React.FC<SocialProps> = ({ data, slideType }) => {
  const {
    title,
    subtitle,
    missionaryName,
    location,
    month,
    year,
    overview,
    testimoniesText,
    prayerRequests,
    pixKey,
    pixName,
    primaryColor,
    secondaryColor,
    socialInstagram,
    photos = [],
    stats = {},
  } = data;

  const bgStyle = { backgroundColor: primaryColor || '#1e3a8a', color: '#ffffff' };

  // 1. CAROUSEL COVER SLIDE (540x675)
  if (slideType === 'cover') {
    return (
      <div
        id="social-slide-cover"
        className="w-[540px] h-[675px] flex flex-col justify-between p-8 relative overflow-hidden shadow-2xl rounded-xl select-none"
        style={bgStyle}
      >
        {photos[0]?.url && (
          <div className="absolute inset-0 opacity-40">
            <SmartPhotoFrame photo={photos[0]} className="w-full h-full" bgColor="bg-slate-950" />
          </div>
        )}
        <div className="relative z-10 flex justify-between items-center">
          <span
            className="text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full shadow-sm"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)', color: '#ffffff' }}
          >
            INFORMATIVO MISSIONÁRIO
          </span>
          <span className="text-xs font-bold px-2.5 py-1 rounded bg-black/50" style={{ color: '#fbbf24' }}>
            {month} {year}
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-3 p-6 rounded-2xl bg-black/60 backdrop-blur-sm border border-white/10">
          <h1
            className="text-2xl font-serif font-bold leading-snug break-words"
            style={{ color: '#ffffff' }}
          >
            {title || 'Relatório de Atividades'}
          </h1>
          {subtitle && (
            <p
              className="text-xs border-l-2 pl-3 italic break-words leading-relaxed"
              style={{ color: '#f1f5f9', borderColor: '#fbbf24' }}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div
          className="relative z-10 pt-4 border-t flex justify-between items-end bg-black/50 p-4 rounded-xl backdrop-blur-sm"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
        >
          <div className="max-w-[360px] overflow-hidden">
            <p className="text-xs font-bold break-words leading-snug" style={{ color: '#ffffff' }}>
              {missionaryName}
            </p>
            <p className="text-[10px] break-words leading-snug mt-0.5" style={{ color: '#cbd5e1' }}>
              {location}
            </p>
          </div>
          <span
            className="text-[10px] font-mono px-2.5 py-1 rounded shrink-0"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff' }}
          >
            Deslize ➔
          </span>
        </div>
      </div>
    );
  }

  // 2. OVERVIEW SLIDE
  if (slideType === 'overview') {
    return (
      <div
        id="social-slide-overview"
        className="w-[540px] h-[675px] flex flex-col justify-between p-8 relative overflow-hidden shadow-2xl rounded-xl select-none"
        style={{ backgroundColor: '#0f172a', color: '#ffffff' }}
      >
        <div
          className="flex justify-between items-center border-b pb-3"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
        >
          <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: '#fbbf24' }}>
            Resumo do Mês
          </h3>
          <span className="text-xs break-all" style={{ color: '#cbd5e1' }}>
            {socialInstagram}
          </span>
        </div>

        <div className="my-auto space-y-4 flex flex-col justify-center">
          <p
            className="text-xs sm:text-sm leading-relaxed text-justify break-words"
            style={{ color: '#f8fafc' }}
          >
            {overview || 'Relatório de missões e evangelismo no campo.'}
          </p>
          {testimoniesText && (
            <div
              className="p-3.5 rounded-lg border-l-4 font-serif italic text-xs break-words leading-relaxed"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: '#fbbf24',
                color: '#f1f5f9',
              }}
            >
              “{testimoniesText}”
            </div>
          )}
        </div>

        <div
          className="pt-3 border-t flex justify-between text-xs"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
        >
          <span className="break-words max-w-[360px]" style={{ color: '#e2e8f0' }}>
            {missionaryName}
          </span>
          <span className="shrink-0" style={{ color: '#cbd5e1' }}>
            Deslize ➔
          </span>
        </div>
      </div>
    );
  }

  // 3. STATS IMPACT SLIDE
  if (slideType === 'stats') {
    return (
      <div
        id="social-slide-stats"
        className="w-[540px] h-[675px] flex flex-col justify-between p-8 relative overflow-hidden shadow-2xl rounded-xl select-none"
        style={{ backgroundColor: '#020617', color: '#ffffff' }}
      >
        <div className="border-b pb-3" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
          <span className="text-[10px] uppercase font-bold" style={{ color: '#fbbf24' }}>
            RESULTADOS NO CAMPO
          </span>
          <h2 className="text-xl font-serif font-bold" style={{ color: '#ffffff' }}>
            Frutos do Mês
          </h2>
        </div>

        <div className="my-auto grid grid-cols-2 gap-4">
          <div
            className="p-5 rounded-xl text-center border flex flex-col items-center justify-center"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(255, 255, 255, 0.15)',
            }}
          >
            <span className="block text-4xl font-bold font-serif" style={{ color: '#fbbf24' }}>
              {stats.soulsSaved || 0}
            </span>
            <span className="text-xs uppercase font-bold mt-1 block" style={{ color: '#e2e8f0' }}>
              Conversões
            </span>
          </div>
          <div
            className="p-5 rounded-xl text-center border flex flex-col items-center justify-center"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(255, 255, 255, 0.15)',
            }}
          >
            <span className="block text-4xl font-bold font-serif" style={{ color: '#fbbf24' }}>
              {stats.peopleEvangelized || 0}
            </span>
            <span className="text-xs uppercase font-bold mt-1 block" style={{ color: '#e2e8f0' }}>
              Alcançados
            </span>
          </div>
          <div
            className="p-5 rounded-xl text-center border flex flex-col items-center justify-center"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(255, 255, 255, 0.15)',
            }}
          >
            <span className="block text-3xl font-bold font-serif" style={{ color: '#ffffff' }}>
              {stats.groupsStarted || 0}
            </span>
            <span className="text-xs uppercase font-bold mt-1 block" style={{ color: '#e2e8f0' }}>
              Grupos
            </span>
          </div>
          <div
            className="p-5 rounded-xl text-center border flex flex-col items-center justify-center"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(255, 255, 255, 0.15)',
            }}
          >
            <span className="block text-3xl font-bold font-serif" style={{ color: '#ffffff' }}>
              {stats.childrenReached || 0}
            </span>
            <span className="text-xs uppercase font-bold mt-1 block" style={{ color: '#e2e8f0' }}>
              Crianças
            </span>
          </div>
        </div>

        <div
          className="pt-3 border-t flex justify-between text-xs"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
        >
          <span className="break-all" style={{ color: '#cbd5e1' }}>
            {socialInstagram}
          </span>
          <span style={{ color: '#cbd5e1' }}>Deslize ➔</span>
        </div>
      </div>
    );
  }

  // 4. PRAYER & PIX SLIDE
  if (slideType === 'prayer') {
    return (
      <div
        id="social-slide-prayer"
        className="w-[540px] h-[675px] flex flex-col justify-between p-8 relative overflow-hidden shadow-2xl rounded-xl select-none"
        style={bgStyle}
      >
        <div className="border-b pb-3" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
          <span className="text-[10px] uppercase font-bold" style={{ color: '#fbbf24' }}>
            INTERCESSÃO & APOIO
          </span>
          <h2 className="text-xl font-serif font-bold" style={{ color: '#ffffff' }}>
            Motivos de Oração & PIX
          </h2>
        </div>

        <div className="my-auto space-y-4 flex flex-col justify-center">
          <div
            className="p-4 rounded-xl text-xs space-y-1"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', color: '#ffffff' }}
          >
            <h4 className="font-bold uppercase" style={{ color: '#fbbf24' }}>
              Orar Por:
            </h4>
            <div
              className="whitespace-pre-line break-words leading-relaxed overflow-hidden max-h-[220px]"
              style={{ color: '#f1f5f9' }}
            >
              {prayerRequests || 'Pela saúde da família missionária e salvação de vidas.'}
            </div>
          </div>

          {pixKey && (
            <div
              className="p-4 rounded-xl flex items-center justify-between shadow-lg gap-3"
              style={{ backgroundColor: '#ffffff', color: '#0f172a' }}
            >
              <div className="overflow-hidden flex-1 min-w-0 space-y-0.5">
                <span className="text-[9px] uppercase font-bold block" style={{ color: '#64748b' }}>
                  CHAVE PIX
                </span>
                <span
                  className="font-mono text-xs font-bold block select-all break-all leading-snug"
                  style={{ color: '#0f172a' }}
                >
                  {pixKey}
                </span>
                {pixName && (
                  <span className="text-[10px] block break-words leading-snug mt-0.5" style={{ color: '#475569' }}>
                    {pixName}
                  </span>
                )}
              </div>
              <div className="shrink-0 p-1 bg-slate-50 rounded border border-slate-200">
                <QRCodeSVG value={pixKey} size={56} />
              </div>
            </div>
          )}
        </div>

        <div
          className="pt-3 border-t text-center text-xs"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
        >
          <p className="font-bold break-words" style={{ color: '#f1f5f9' }}>
            {socialInstagram} • {missionaryName}
          </p>
        </div>
      </div>
    );
  }

  // 5. STORIES & WHATSAPP STATUS (360x640)
  if (slideType === 'story') {
    const isLongOverview = (overview || '').length > 180;

    return (
      <div
        id="social-slide-story"
        className="w-[360px] h-[640px] flex flex-col justify-between p-5 relative overflow-hidden shadow-2xl rounded-2xl select-none"
        style={bgStyle}
      >
        {photos[0]?.url && (
          <div className="absolute inset-0 opacity-40">
            <SmartPhotoFrame photo={photos[0]} className="w-full h-full" bgColor="bg-slate-950" />
          </div>
        )}

        {/* Top Header Badge */}
        <div
          className="relative z-10 flex justify-between items-center px-3 py-1.5 rounded-full text-[10px] shadow-md"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', color: '#ffffff' }}
        >
          <span className="font-bold tracking-wide" style={{ color: '#fbbf24' }}>
            INFORMATIVO MISSIONÁRIO
          </span>
          <span className="font-semibold" style={{ color: '#ffffff' }}>
            {month} {year}
          </span>
        </div>

        {/* Middle Main Content Card */}
        <div
          className="relative z-10 my-auto p-4 rounded-xl space-y-3 flex flex-col justify-between"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
          }}
        >
          <div>
            <h2
              className="text-lg sm:text-xl font-serif font-bold break-words leading-snug"
              style={{ color: '#ffffff' }}
            >
              {title || 'Relatório do Campo'}
            </h2>
            {subtitle && (
              <p className="text-[11px] italic mt-0.5" style={{ color: '#fbbf24' }}>
                {subtitle}
              </p>
            )}
          </div>

          <p
            className={`${
              isLongOverview ? 'text-[11px] leading-snug' : 'text-xs leading-relaxed'
            } break-words`}
            style={{ color: '#f8fafc' }}
          >
            {overview}
          </p>

          <div
            className="grid grid-cols-2 gap-2 text-center pt-2.5 border-t"
            style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            <div className="bg-white/10 p-1.5 rounded-lg">
              <span className="text-lg font-bold block leading-none" style={{ color: '#fbbf24' }}>
                {stats.soulsSaved || 0}
              </span>
              <span className="block text-[9px] uppercase font-bold mt-1" style={{ color: '#e2e8f0' }}>
                Decisões
              </span>
            </div>
            <div className="bg-white/10 p-1.5 rounded-lg">
              <span className="text-lg font-bold block leading-none" style={{ color: '#fbbf24' }}>
                {stats.childrenReached || 0}
              </span>
              <span className="block text-[9px] uppercase font-bold mt-1" style={{ color: '#e2e8f0' }}>
                Crianças
              </span>
            </div>
          </div>
        </div>

        {/* Bottom PIX & Missionary Box */}
        <div
          className="relative z-10 p-3 rounded-xl flex items-center justify-between text-[10px] gap-2 shadow-lg"
          style={{ backgroundColor: '#ffffff', color: '#0f172a' }}
        >
          <div className="overflow-hidden flex-1 space-y-0.5">
            {pixKey && (
              <div className="font-bold leading-tight break-all" style={{ color: '#0f172a' }}>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">CHAVE PIX:</span>
                <span className="font-mono text-[11px]">{pixKey}</span>
              </div>
            )}
            <div className="font-medium leading-tight break-words text-slate-700">
              {missionaryName} {location ? `• ${location}` : ''}
            </div>
          </div>
          {pixKey && (
            <div className="shrink-0 p-1 bg-slate-50 rounded border border-slate-200">
              <QRCodeSVG value={pixKey} size={38} />
            </div>
          )}
        </div>
      </div>
    );
  }

  // 6. FACEBOOK / HEADER BANNER (600x315)
  return (
    <div
      id="social-slide-banner"
      className="w-[600px] h-[315px] flex flex-col justify-between p-6 relative overflow-hidden shadow-2xl rounded-xl select-none"
      style={bgStyle}
    >
      {photos[0]?.url && (
        <div className="absolute inset-0 opacity-40">
          <SmartPhotoFrame photo={photos[0]} className="w-full h-full" bgColor="bg-slate-950" />
        </div>
      )}

      <div className="relative z-10 flex justify-between items-center text-xs font-bold">
        <span className="bg-black/60 px-2.5 py-1 rounded" style={{ color: '#fbbf24' }}>
          BOLETIM INFORMATIVO • {month} {year}
        </span>
        <span className="break-words bg-black/60 px-2.5 py-1 rounded" style={{ color: '#ffffff' }}>
          {location}
        </span>
      </div>

      <div className="relative z-10 max-w-lg overflow-hidden bg-black/60 p-3.5 rounded-xl backdrop-blur-sm border border-white/10">
        <h1
          className="text-lg sm:text-xl font-serif font-bold drop-shadow break-words leading-snug"
          style={{ color: '#ffffff' }}
        >
          {title || 'Relatório de Atividades'}
        </h1>
        <p className="text-xs mt-1 break-words leading-relaxed" style={{ color: '#f1f5f9' }}>
          {subtitle || overview}
        </p>
      </div>

      <div
        className="relative z-10 flex justify-between items-center text-xs border-t pt-2 gap-2 bg-black/50 p-2 rounded-lg"
        style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
      >
        <span className="break-words max-w-[340px] font-bold" style={{ color: '#ffffff' }}>
          {missionaryName} ({socialInstagram})
        </span>
        {pixKey && (
          <span
            className="font-mono px-2 py-0.5 rounded text-[10px] shrink-0 break-all"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff' }}
          >
            PIX: {pixKey}
          </span>
        )}
      </div>
    </div>
  );
};

