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

export const TemplateGradeDinamica: React.FC<Props> = ({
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
    evangelismText,
    discipleshipText,
    testimoniesText,
    prayerRequests,
    pixKey,
    contactEmail,
    contactPhone,
    socialInstagram,
    photos = [],
    stats = {},
  } = data;

  const displayPhotos = photos.slice(0, 6);

  return (
    <div className="w-[800px] h-[1131px] bg-slate-900 text-white font-sans p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden text-[12px] leading-relaxed select-none">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase block">
            {getSectionTitle('GRADE DINÂMICA EDITORIAL', data)}
          </span>
          <h1 className="text-2xl font-serif font-bold text-white">{title}</h1>
          <p className="text-xs text-slate-400">{missionaryName} • {location}</p>
        </div>
        <div className="text-right">
          <span className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950 font-mono font-bold text-xs">
            {month} {year}
          </span>
        </div>
      </div>

      {/* 6-Photo Dynamic Grid Section */}
      <div className="grid grid-cols-3 gap-2.5 h-[340px] mb-4 shrink-0">
        {Array.from({ length: 6 }).map((_, idx) => {
          const photo = displayPhotos[idx];
          return (
            <div key={idx} className="rounded-xl overflow-hidden border border-slate-700 relative bg-slate-800">
              {photo ? (
                <SmartPhotoFrame
                  photo={photo}
                  isEditingLayout={isEditingLayout}
                  onUpdatePhoto={onUpdatePhoto}
                  photoLabel={`Foto ${idx + 1}`}
                  className="w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center text-slate-600 text-xs italic h-full">
                  Sem Imagem
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Stats Cards */}
      {shouldShowStats(data) && (
        <div className="grid grid-cols-4 gap-3 text-center mb-4 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
          <div>
            <span className="text-base font-bold font-mono text-emerald-400 block">{stats.soulsSaved || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-400">{getSectionTitle('Decisões', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-emerald-400 block">{stats.peopleEvangelized || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-400">{getSectionTitle('Evangelizados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-emerald-400 block">{stats.groupsStarted || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-400">{getSectionTitle('Discipulados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-emerald-400 block">{stats.childrenReached || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-400">{getSectionTitle('Crianças', data)}</span>
          </div>
        </div>
      )}

      {/* Text Columns */}
      <div className="grid grid-cols-12 gap-5 flex-1 overflow-hidden mb-4">
        <div className="col-span-7 space-y-3">
          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1 border-b border-slate-700 pb-1">
              {getSectionTitle('Visão do Mês', data)}
            </h3>
            <p className="text-slate-300 text-justify text-[11.5px]">{overview}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10.5px]">
            {evangelismText && (
              <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-700">
                <h4 className="font-bold text-emerald-300 uppercase mb-0.5">{getSectionTitle('Evangelismo', data)}</h4>
                <p className="text-slate-400">{evangelismText}</p>
              </div>
            )}
            {discipleshipText && (
              <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-700">
                <h4 className="font-bold text-emerald-300 uppercase mb-0.5">{getSectionTitle('Discipulado', data)}</h4>
                <p className="text-slate-400">{discipleshipText}</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-5 space-y-3">
          {testimoniesText && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl italic text-emerald-200 text-[11px]">
              “{testimoniesText}”
            </div>
          )}

          {prayerRequests && (
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-[10.5px]">
              <h4 className="font-bold text-slate-200 uppercase mb-1">{getSectionTitle('Pedidos de Oração', data)}</h4>
              <p className="text-slate-400 whitespace-pre-line">{prayerRequests}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        {pixKey && (
          <div className="flex items-center gap-2">
            <QRCodeSVG value={pixKey} size={36} bgColor="#0f172a" fgColor="#10b981" />
            <div>
              <span className="text-[9px] uppercase font-bold text-emerald-400 block">{getSectionTitle('PIX DE APOIO', data)}</span>
              <span className="font-mono font-bold text-white text-xs">{pixKey}</span>
            </div>
          </div>
        )}
        <div className="text-right">
          <p className="font-bold text-white">{missionaryName}</p>
          <p className="text-[10px]">{contactEmail} • {contactPhone}</p>
          <p className="text-[10px] text-emerald-400 font-semibold">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
