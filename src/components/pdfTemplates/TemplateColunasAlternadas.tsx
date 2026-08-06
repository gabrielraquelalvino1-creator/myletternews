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

export const TemplateColunasAlternadas: React.FC<Props> = ({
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
    childrenMinistryText,
    testimoniesText,
    prayerRequests,
    pixKey,
    contactEmail,
    contactPhone,
    socialInstagram,
    primaryColor,
    photos = [],
    stats = {},
  } = data;

  const p1 = photos[0] || { id: 'p1', url: data.coverPhotoUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop' };
  const p2 = photos[1];
  const p3 = photos[2];

  return (
    <div className="w-[800px] h-[1131px] bg-white text-slate-800 font-sans p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden text-[12px] leading-relaxed select-none">
      {/* Top Header Bar */}
      <div className="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
            {getSectionTitle('LAYOUT RÍTMICO ALTERNADO', data)}
          </span>
          <h2 className="text-xl font-serif font-bold text-slate-900">{missionaryName}</h2>
          <p className="text-xs text-slate-600">{location}</p>
        </div>
        <div className="text-right">
          <span className="px-3 py-1 rounded bg-slate-900 text-white font-mono text-xs font-bold">
            {month} {year}
          </span>
        </div>
      </div>

      <div className="mb-3">
        <h1 className="text-2xl font-serif font-bold text-slate-900 leading-tight">{title}</h1>
        {subtitle && <p className="text-xs italic text-slate-600 mt-0.5">{subtitle}</p>}
      </div>

      {/* Row 1: Image Left, Text Right */}
      <div className="grid grid-cols-12 gap-4 items-center bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <div className="col-span-5 h-[160px] rounded-xl overflow-hidden border border-slate-300 relative bg-slate-900">
          <SmartPhotoFrame
            photo={p1}
            isEditingLayout={isEditingLayout}
            onUpdatePhoto={onUpdatePhoto}
            photoLabel={getSectionTitle('Foto Principal', data)}
            className="w-full h-full"
          />
        </div>
        <div className="col-span-7 space-y-1">
          <h3 className="font-serif font-bold text-sm text-slate-900 border-b border-slate-300 pb-1">
            {getSectionTitle('Resumo & Visão Geral', data)}
          </h3>
          <p className="text-[11.5px] text-slate-700 leading-normal">{overview}</p>
        </div>
      </div>

      {/* Stats Ribbon */}
      {shouldShowStats(data) && (
        <div className="grid grid-cols-4 gap-2 text-center my-3 bg-slate-900 text-white p-2.5 rounded-xl">
          <div>
            <span className="text-base font-bold font-mono text-amber-400 block">{stats.soulsSaved || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-300">{getSectionTitle('Decisões', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-amber-400 block">{stats.peopleEvangelized || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-300">{getSectionTitle('Evangelizados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-amber-400 block">{stats.groupsStarted || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-300">{getSectionTitle('Discipulado', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-amber-400 block">{stats.childrenReached || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-300">{getSectionTitle('Crianças', data)}</span>
          </div>
        </div>
      )}

      {/* Row 2: Text Left, Image Right */}
      <div className="grid grid-cols-12 gap-4 items-center bg-blue-50/50 p-3 rounded-2xl border border-blue-100">
        <div className="col-span-7 space-y-1">
          <h3 className="font-serif font-bold text-sm text-blue-950 border-b border-blue-200 pb-1">
            {getSectionTitle('Evangelismo & Ações no Campo', data)}
          </h3>
          <p className="text-[11px] text-slate-700 leading-normal">{evangelismText || overview}</p>
        </div>
        <div className="col-span-5 h-[160px] rounded-xl overflow-hidden border border-blue-200 relative bg-slate-900">
          {p2 ? (
            <SmartPhotoFrame
              photo={p2}
              isEditingLayout={isEditingLayout}
              onUpdatePhoto={onUpdatePhoto}
              photoLabel={getSectionTitle('Imagem Secundária', data)}
              className="w-full h-full"
            />
          ) : (
            <div className="flex items-center justify-center text-slate-400 text-xs italic h-full">Sem Foto</div>
          )}
        </div>
      </div>

      {/* Bottom Block */}
      <div className="grid grid-cols-12 gap-4 mt-3 flex-1 overflow-hidden">
        <div className="col-span-6 space-y-2">
          {discipleshipText && (
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <h4 className="font-bold text-xs uppercase text-slate-900 mb-0.5">{getSectionTitle('Discipulado', data)}</h4>
              <p className="text-[10.5px] text-slate-600">{discipleshipText}</p>
            </div>
          )}
          {testimoniesText && (
            <div className="italic bg-amber-50 p-3 rounded-xl border border-amber-200 text-[10.5px] text-amber-900">
              “{testimoniesText}”
            </div>
          )}
        </div>

        <div className="col-span-6 space-y-2">
          {prayerRequests && (
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[10.5px]">
              <h4 className="font-bold uppercase text-slate-900 mb-0.5">{getSectionTitle('Oração & Desafios', data)}</h4>
              <p className="text-slate-600 whitespace-pre-line">{prayerRequests}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
        {pixKey && (
          <div className="flex items-center gap-2">
            <QRCodeSVG value={pixKey} size={38} />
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
