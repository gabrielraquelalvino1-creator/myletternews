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

export const TemplateRevistaInstitucional: React.FC<Props> = ({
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
  const p3 = photos[2];

  return (
    <div className="w-[800px] h-[1131px] bg-white text-slate-900 font-sans p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden text-[12px] leading-relaxed select-none">
      {/* Top Formal Institutional Banner */}
      <div className="bg-slate-900 text-white -mx-8 -mt-8 p-6 flex justify-between items-center border-b-4 border-blue-600 mb-5">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-blue-400 uppercase block">
            {getSectionTitle('RELATÓRIO INSTITUCIONAL E MINISTERIAL', data)}
          </span>
          <h1 className="text-2xl font-serif font-bold text-white">{title}</h1>
          <p className="text-xs text-slate-300">{missionaryName} • {location}</p>
        </div>
        <div className="text-right">
          <span className="px-3 py-1.5 rounded bg-blue-600 text-white font-mono text-xs font-bold">
            {month} / {year}
          </span>
        </div>
      </div>

      {/* Main Feature Layout */}
      <div className="grid grid-cols-12 gap-5 mb-4">
        <div className="col-span-7 space-y-3">
          <div className="h-[200px] rounded-xl overflow-hidden border border-slate-200 shadow-sm relative bg-slate-900">
            <SmartPhotoFrame
              photo={p1}
              isEditingLayout={isEditingLayout}
              onUpdatePhoto={onUpdatePhoto}
              photoLabel={getSectionTitle('Capa Principal', data)}
              className="w-full h-full"
            />
          </div>
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <h3 className="text-xs font-serif font-bold uppercase text-blue-900 border-b border-slate-200 pb-1 mb-1">
              {getSectionTitle('Síntese Executiva do Mês', data)}
            </h3>
            <p className="text-[11.5px] text-slate-700 text-justify leading-relaxed">{overview}</p>
          </div>
        </div>

        <div className="col-span-5 space-y-3">
          {/* Institutional Stats */}
          {shouldShowStats(data) && (
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl space-y-2 text-center">
              <h4 className="text-[10px] font-bold text-blue-900 uppercase font-mono tracking-wider">
                {getSectionTitle('Métricas do Ministério', data)}
              </h4>
              <div className="grid grid-cols-2 gap-2 text-slate-800">
                <div className="bg-white p-2 rounded-lg border border-blue-100 shadow-2xs">
                  <span className="text-lg font-bold font-mono text-blue-700 block">{stats.soulsSaved || 0}</span>
                  <span className="text-[9px] uppercase text-slate-500 font-bold block">{getSectionTitle('Conversões', data)}</span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-blue-100 shadow-2xs">
                  <span className="text-lg font-bold font-mono text-blue-700 block">{stats.peopleEvangelized || 0}</span>
                  <span className="text-[9px] uppercase text-slate-500 font-bold block">{getSectionTitle('Alcançados', data)}</span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-blue-100 shadow-2xs">
                  <span className="text-lg font-bold font-mono text-blue-700 block">{stats.groupsStarted || 0}</span>
                  <span className="text-[9px] uppercase text-slate-500 font-bold block">{getSectionTitle('Discipulados', data)}</span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-blue-100 shadow-2xs">
                  <span className="text-lg font-bold font-mono text-blue-700 block">{stats.childrenReached || 0}</span>
                  <span className="text-[9px] uppercase text-slate-500 font-bold block">{getSectionTitle('Crianças', data)}</span>
                </div>
              </div>
            </div>
          )}

          {p2 && (
            <div className="h-[120px] rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900">
              <SmartPhotoFrame
                photo={p2}
                isEditingLayout={isEditingLayout}
                onUpdatePhoto={onUpdatePhoto}
                photoLabel={getSectionTitle('Imagem Secundária', data)}
                className="w-full h-full"
              />
            </div>
          )}
        </div>
      </div>

      {/* Middle Text Grid */}
      <div className="grid grid-cols-12 gap-5 flex-1 overflow-hidden mb-4">
        <div className="col-span-7 space-y-3">
          <div className="grid grid-cols-2 gap-3 text-[10.5px]">
            {evangelismText && (
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <h4 className="font-bold text-slate-900 uppercase mb-0.5 border-b pb-0.5">{getSectionTitle('Ações Evangélicas', data)}</h4>
                <p className="text-slate-600">{evangelismText}</p>
              </div>
            )}
            {discipleshipText && (
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <h4 className="font-bold text-slate-900 uppercase mb-0.5 border-b pb-0.5">{getSectionTitle('Ensino & Discipulado', data)}</h4>
                <p className="text-slate-600">{discipleshipText}</p>
              </div>
            )}
          </div>

          {testimoniesText && (
            <div className="italic bg-blue-50/60 p-3 rounded-xl border border-blue-200 text-[11px] text-blue-950">
              “{testimoniesText}”
            </div>
          )}
        </div>

        <div className="col-span-5 space-y-3">
          {p3 && (
            <div className="h-[90px] rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900">
              <SmartPhotoFrame
                photo={p3}
                isEditingLayout={isEditingLayout}
                onUpdatePhoto={onUpdatePhoto}
                photoLabel="Foto 3"
                className="w-full h-full"
              />
            </div>
          )}

          {prayerRequests && (
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[10.5px]">
              <h4 className="font-bold text-slate-900 uppercase mb-0.5">{getSectionTitle('Agenda & Pedidos de Oração', data)}</h4>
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
              <span className="text-[9px] uppercase font-bold text-slate-400 block">{getSectionTitle('PIX INSTITUCIONAL', data)}</span>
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
