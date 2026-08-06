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

export const TemplateCitacoesDestaque: React.FC<Props> = ({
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

  const p1 = photos[0] || { id: 'p1', url: data.coverPhotoUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop' };
  const p2 = photos[1];

  return (
    <div className="w-[800px] h-[1131px] bg-amber-50/40 text-slate-900 font-serif p-9 flex flex-col justify-between shadow-2xl relative overflow-hidden text-[12px] leading-relaxed select-none">
      {/* Header */}
      <div className="border-b-2 border-slate-900 pb-3 mb-4 flex justify-between items-end">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
            {getSectionTitle('EDITORIAL EDITORIAL COM CITAÇÕES', data)}
          </span>
          <h2 className="text-xl font-bold">{missionaryName}</h2>
          <p className="text-xs text-slate-600 font-sans">{location}</p>
        </div>
        <span className="text-xs font-mono font-bold bg-slate-900 text-amber-200 px-3 py-1 rounded">
          {month} {year}
        </span>
      </div>

      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold text-slate-950 leading-tight">{title}</h1>
        {subtitle && <p className="text-sm italic text-slate-700 mt-1">{subtitle}</p>}
      </div>

      {/* Quote Hero Banner */}
      {testimoniesText && (
        <div className="bg-slate-900 text-amber-100 p-5 rounded-2xl shadow-md my-2 text-center relative overflow-hidden">
          <span className="text-5xl font-serif text-amber-500/30 absolute -top-2 left-3 font-bold select-none">“</span>
          <p className="text-sm italic font-serif relative z-10 px-4">“{testimoniesText}”</p>
          <span className="text-[10px] font-sans uppercase font-bold text-amber-400 block mt-2 tracking-wider">
            {getSectionTitle('Testemunho em Destaque', data)}
          </span>
        </div>
      )}

      {/* Photo & Story Section */}
      <div className="grid grid-cols-12 gap-5 my-3 items-center">
        <div className="col-span-5 h-[210px] rounded-2xl overflow-hidden border border-amber-200 shadow-md bg-slate-900">
          <SmartPhotoFrame
            photo={p1}
            isEditingLayout={isEditingLayout}
            onUpdatePhoto={onUpdatePhoto}
            photoLabel={getSectionTitle('Foto Principal', data)}
            className="w-full h-full"
          />
        </div>
        <div className="col-span-7 space-y-2 font-sans">
          <h3 className="font-serif font-bold text-sm text-slate-900 border-b border-amber-300 pb-1">
            {getSectionTitle('Resumo & Visão Geral', data)}
          </h3>
          <p className="text-[11.5px] text-slate-800 text-justify leading-relaxed">{overview}</p>
        </div>
      </div>

      {/* Stats Bar */}
      {shouldShowStats(data) && (
        <div className="grid grid-cols-4 gap-2 text-center bg-amber-100 p-2.5 rounded-xl border border-amber-200 font-sans my-2">
          <div>
            <span className="text-base font-bold font-mono text-slate-900 block">{stats.soulsSaved || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-600">{getSectionTitle('Conversões', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-slate-900 block">{stats.peopleEvangelized || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-600">{getSectionTitle('Alcançados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-slate-900 block">{stats.groupsStarted || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-600">{getSectionTitle('Discipulados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-slate-900 block">{stats.childrenReached || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-600">{getSectionTitle('Crianças', data)}</span>
          </div>
        </div>
      )}

      {/* Bottom Text and Secondary Image */}
      <div className="grid grid-cols-12 gap-5 flex-1 overflow-hidden font-sans my-2">
        <div className="col-span-7 space-y-2">
          {evangelismText && (
            <div>
              <h4 className="font-serif font-bold text-xs uppercase text-slate-900 border-b pb-0.5 mb-1">{getSectionTitle('Evangelismo', data)}</h4>
              <p className="text-[10.5px] text-slate-700">{evangelismText}</p>
            </div>
          )}
          {discipleshipText && (
            <div>
              <h4 className="font-serif font-bold text-xs uppercase text-slate-900 border-b pb-0.5 mb-1">{getSectionTitle('Discipulado', data)}</h4>
              <p className="text-[10.5px] text-slate-700">{discipleshipText}</p>
            </div>
          )}
        </div>

        <div className="col-span-5 space-y-2">
          {p2 && (
            <div className="h-[100px] rounded-xl overflow-hidden border border-amber-200 shadow-xs bg-slate-900">
              <SmartPhotoFrame
                photo={p2}
                isEditingLayout={isEditingLayout}
                onUpdatePhoto={onUpdatePhoto}
                photoLabel={getSectionTitle('Imagem Secundária', data)}
                className="w-full h-full"
              />
            </div>
          )}
          {prayerRequests && (
            <div className="bg-white p-2.5 rounded-xl border border-amber-200 text-[10.5px]">
              <h4 className="font-serif font-bold uppercase text-slate-900 mb-0.5">{getSectionTitle('Motivos de Oração', data)}</h4>
              <p className="text-slate-700 whitespace-pre-line">{prayerRequests}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-300 flex items-center justify-between text-xs text-slate-600 font-sans">
        {pixKey && (
          <div className="flex items-center gap-2">
            <QRCodeSVG value={pixKey} size={36} />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block">{getSectionTitle('PIX DE APOIO', data)}</span>
              <span className="font-mono font-bold text-slate-900 text-xs">{pixKey}</span>
            </div>
          </div>
        )}
        <div className="text-right">
          <p className="font-bold text-slate-900">{missionaryName}</p>
          <p className="text-[10px]">{contactEmail} • {contactPhone}</p>
          <p className="text-[10px] text-blue-700 font-semibold">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
