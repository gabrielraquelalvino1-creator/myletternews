import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ReportData, PhotoItem } from '../../types';
import { SmartPhotoFrame } from '../SmartPhotoFrame';
import { shouldShowStats } from '../../lib/defaults';
import { getSectionTitle } from '../../lib/translationHelper';

interface Props {
  data: ReportData;
  isEditingLayout?: boolean;
  onUpdatePhoto?: (updatedPhoto: PhotoItem) => void;
}

export const TemplateStorytelling: React.FC<Props> = ({
  data,
  isEditingLayout = false,
  onUpdatePhoto,
}) => {
  const {
    title,
    subtitle,
    missionaryName,
    location,
    month,
    year,
    overview,
    pastoralMessage,
    evangelismText,
    discipleshipText,
    childrenMinistryText,
    testimoniesText,
    prayerRequests,
    gratitudeList,
    nextChallenges,
    pixKey,
    pixName,
    contactEmail,
    contactPhone,
    socialInstagram,
    primaryColor,
    secondaryColor,
    photos = [],
    stats = {},
  } = data;

  const coverPhoto = photos[0]?.url || data.coverPhotoUrl;
  const p1Photo = photos[1]?.url || photos[0]?.url;
  const p2Photo = photos[2]?.url || photos[1]?.url;
  const p3Photo = photos[3]?.url;

  return (
    <div className="flex flex-col gap-0 select-none">
      {/* PAGE 1: FULL COVER */}
      <div className="w-[800px] h-[1131px] bg-slate-900 text-white font-serif p-10 flex flex-col justify-between relative shadow-2xl rounded-sm overflow-hidden border border-slate-800">
        {/* Background Image Layer */}
        {coverPhoto && (
          <div className="absolute inset-0 opacity-40">
            <SmartPhotoFrame
              photo={photos[0]}
              fallbackUrl={coverPhoto}
              isEditingLayout={isEditingLayout}
              onUpdatePhoto={onUpdatePhoto}
              photoLabel={getSectionTitle('Capa Principal', data)}
              className="w-full h-full"
              bgColor="bg-slate-900"
            />
          </div>
        )}

        {/* Top Header */}
        <div className="relative z-10 flex justify-between items-center border-b pb-4" style={{ borderColor: 'rgba(255, 255, 255, 0.25)' }}>
          <span className="text-xs uppercase font-sans font-bold tracking-[0.3em]" style={{ color: '#fbbf24' }}>
            {getSectionTitle('RELATÓRIO EDITORIAL NARRATIVO', data)}
          </span>
          <span
            className="text-xs font-sans font-bold px-3.5 py-1 rounded-full border"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              borderColor: 'rgba(255, 255, 255, 0.3)',
            }}
          >
            {month} {year}
          </span>
        </div>

        {/* Center Title Block */}
        <div className="relative z-10 my-auto max-w-xl space-y-3">
          <span className="text-xs font-sans uppercase tracking-widest block font-semibold text-slate-200">
            {location}
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base font-serif italic border-l-4 border-amber-400 pl-3 py-1 leading-relaxed text-slate-100">
              {subtitle}
            </p>
          )}
        </div>

        {/* Bottom Author Info */}
        <div className="relative z-10 flex justify-between items-end border-t pt-5 font-sans" style={{ borderColor: 'rgba(255, 255, 255, 0.25)' }}>
          <div>
            <p className="text-[11px] uppercase font-bold text-slate-300">{getSectionTitle('Campo Missionário', data)}</p>
            <p className="text-base font-serif font-bold text-white">{missionaryName}</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-amber-400 block">{getSectionTitle('PÁGINA 1 — CAPA', data)}</span>
          </div>
        </div>
      </div>

      {/* PAGE 2: HISTÓRIA DO MÊS & VISÃO GERAL */}
      <div className="w-[800px] h-[1131px] bg-white text-slate-800 font-sans p-9 flex flex-col justify-between shadow-2xl rounded-sm border border-slate-200 text-[12.5px] leading-relaxed overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center border-b-2 pb-3 mb-5 shrink-0" style={{ borderColor: primaryColor }}>
          <div>
            <span className="text-[9.5px] font-bold uppercase text-slate-400">{getSectionTitle('PÁGINA 2 — CAPÍTULO I', data)}</span>
            <h2 className="text-xl font-serif font-bold text-slate-900">{getSectionTitle('Como Foi o Nosso Mês', data)}</h2>
          </div>
          <span className="text-xs font-bold text-slate-500">{month} {year}</span>
        </div>

        {/* Story Text & Photo */}
        <div className="grid grid-cols-12 gap-6 mb-auto flex-1 overflow-hidden">
          <div className="col-span-7 space-y-4">
            <div>
              <h3 className="text-sm font-serif font-bold text-slate-900 mb-2">{getSectionTitle('Visão Geral das Atividades', data)}</h3>
              <p className="text-slate-700 text-justify text-[11.5px] leading-relaxed break-words">
                <span className="float-left text-3xl font-serif font-bold mr-1.5 leading-none" style={{ color: primaryColor }}>
                  {overview.charAt(0)}
                </span>
                {overview.slice(1)}
              </p>
            </div>

            {pastoralMessage && (
              <div className="bg-amber-50 p-3.5 rounded-lg border-l-4 border-amber-600 font-serif italic text-amber-900 text-xs shadow-xs break-words">
                “{pastoralMessage}”
              </div>
            )}

            {evangelismText && (
              <div>
                <h4 className="font-bold text-xs text-slate-900 mb-1 border-b pb-0.5">{getSectionTitle('Atuação em Evangelismo', data)}</h4>
                <p className="text-[11px] text-slate-600 break-words">{evangelismText}</p>
              </div>
            )}
          </div>

          <div className="col-span-5 space-y-4">
            {p1Photo && (
              <div className="rounded-lg overflow-hidden border border-slate-200 shadow-sm bg-slate-900">
                <div className="h-56 w-full">
                  <SmartPhotoFrame photo={photos[1]} fallbackUrl={p1Photo} className="w-full h-full" bgColor="bg-slate-900" />
                </div>
                {photos[1]?.caption && (
                  <p className="p-2 bg-slate-100 text-[9.5px] text-slate-600 italic">
                    {photos[1].caption}
                  </p>
                )}
              </div>
            )}

            {/* Impact Highlights */}
            {shouldShowStats(data) && (
              <div className="bg-slate-900 text-white p-3.5 rounded-lg text-center space-y-2">
                <span className="text-[11px] uppercase font-bold text-amber-400">{getSectionTitle('Impacto Direto', data)}</span>
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div>
                    <span className="block text-lg font-bold font-serif">{stats.soulsSaved || 0}</span>
                    <span className="text-[8.5px] uppercase opacity-80">{getSectionTitle('Conversões', data)}</span>
                  </div>
                  <div>
                    <span className="block text-lg font-bold font-serif">{stats.peopleEvangelized || 0}</span>
                    <span className="text-[8.5px] uppercase opacity-80">{getSectionTitle('Alcançados', data)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t pt-3 flex justify-between text-xs text-slate-400 shrink-0">
          <span>{missionaryName} • {location}</span>
          <span>{getSectionTitle('INFORMATIVO MISSIONÁRIO', data)}</span>
        </div>
      </div>

      {/* PAGE 3: PÁGINA FINAL - INTERCESSÃO & APOIO PIX */}
      <div className="w-[800px] h-[1131px] bg-slate-50 text-slate-900 font-sans p-9 flex flex-col justify-between shadow-2xl rounded-sm border border-slate-200 text-[12.5px] leading-relaxed overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center border-b-2 pb-3 mb-5 shrink-0" style={{ borderColor: primaryColor }}>
          <div>
            <span className="text-[9.5px] font-bold uppercase text-slate-400">{getSectionTitle('PÁGINA 3 — CAPÍTULO FINAL', data)}</span>
            <h2 className="text-xl font-serif font-bold text-slate-900">{getSectionTitle('Intercessão & Parceiros na Missão', data)}</h2>
          </div>
          <span className="text-xs font-bold text-slate-500">{month} {year}</span>
        </div>

        {/* Content */}
        <div className="grid grid-cols-12 gap-6 mb-auto flex-1 overflow-hidden">
          {/* Left Column */}
          <div className="col-span-6 space-y-4">
            {prayerRequests && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
                <h3 className="font-serif font-bold text-sm text-amber-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  {getSectionTitle('Pedidos de Oração', data)}
                </h3>
                <div className="whitespace-pre-line text-slate-700 text-[11px] break-words">{prayerRequests}</div>
              </div>
            )}

            {gratitudeList && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
                <h3 className="font-serif font-bold text-sm text-emerald-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  {getSectionTitle('Motivos de Gratidão', data)}
                </h3>
                <div className="whitespace-pre-line text-slate-700 text-[11px] break-words">{gratitudeList}</div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="col-span-6 space-y-4">
            {nextChallenges && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1.5">
                <h3 className="font-serif font-bold text-sm text-blue-900">{getSectionTitle('Próximos Desafios', data)}</h3>
                <p className="text-slate-700 text-[11px] break-words">{nextChallenges}</p>
              </div>
            )}

            {p2Photo && (
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900 h-40">
                <SmartPhotoFrame photo={photos[2] || photos[1]} fallbackUrl={p2Photo} className="w-full h-full" bgColor="bg-slate-900" />
              </div>
            )}

            {/* PIX Support Box */}
            <div className="bg-slate-900 text-white p-4 rounded-xl text-center space-y-2.5 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">{getSectionTitle('Contribua com a Missão', data)}</h4>
              {pixKey && (
                <div className="bg-white text-slate-900 p-2.5 rounded-lg flex items-center justify-center gap-3 max-w-sm mx-auto shadow-inner">
                  <QRCodeSVG value={pixKey} size={54} />
                  <div className="text-left">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">{getSectionTitle('CHAVE PIX', data)}</span>
                    <span className="font-mono font-bold text-slate-900 text-xs block select-all">{pixKey}</span>
                    <span className="text-[9.5px] text-slate-500">{pixName}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t pt-3 flex justify-between items-center text-xs text-slate-600 bg-white -mx-9 -mb-9 p-5 rounded-b-sm shrink-0">
          <div>
            <p className="font-bold text-slate-900 text-xs">{missionaryName}</p>
            <p className="text-[10.5px] text-slate-500">{location}</p>
          </div>
          <div className="text-right">
            <p className="text-[10.5px] text-slate-700">{contactEmail} | {contactPhone}</p>
            <p className="text-[10.5px] font-bold text-amber-700">{socialInstagram}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
