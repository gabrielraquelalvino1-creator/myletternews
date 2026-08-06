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

export const TemplateFotoPrincipalApoio: React.FC<Props> = ({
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

  const mainPhoto = photos[0] || { id: 'p0', url: data.coverPhotoUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop' };
  const supportPhotos = photos.slice(1, 4);

  return (
    <div className="w-[800px] h-[1131px] bg-slate-50 text-slate-900 font-sans p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden text-[12px] leading-relaxed select-none">
      {/* Header */}
      <div className="flex justify-between items-end border-b-2 border-amber-500 pb-3 mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 font-mono block">
            {getSectionTitle('EDITORIAL COM FOTOS DE APOIO', data)}
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-900">{title}</h1>
          <p className="text-xs text-slate-600">{missionaryName} • {location}</p>
        </div>
        <div className="text-right">
          <span className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-mono font-bold text-xs">
            {month} {year}
          </span>
        </div>
      </div>

      {/* Main Feature Banner (Large) */}
      <div className="relative w-full h-[260px] rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-slate-900 mb-4 shrink-0">
        <SmartPhotoFrame
          photo={mainPhoto}
          isEditingLayout={isEditingLayout}
          onUpdatePhoto={onUpdatePhoto}
          photoLabel={getSectionTitle('Foto Principal', data)}
          className="w-full h-full"
        />
        {mainPhoto.caption && !isEditingLayout && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 p-3 text-white">
            <p className="text-xs font-medium">{mainPhoto.caption}</p>
          </div>
        )}
      </div>

      {/* Support Photos Row (3 Photos) */}
      {supportPhotos.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-4 h-[110px] shrink-0">
          {supportPhotos.map((p, idx) => (
            <div key={p.id || idx} className="rounded-xl overflow-hidden border border-slate-300 relative shadow-sm bg-slate-900">
              <SmartPhotoFrame
                photo={p}
                isEditingLayout={isEditingLayout}
                onUpdatePhoto={onUpdatePhoto}
                photoLabel={`Apoio ${idx + 1}`}
                className="w-full h-full"
              />
            </div>
          ))}
        </div>
      )}

      {/* Stats Cards */}
      {shouldShowStats(data) && (
        <div className="grid grid-cols-4 gap-2 text-center mb-4 bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
          <div>
            <span className="text-base font-bold font-mono text-amber-600 block">{stats.soulsSaved || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-500">{getSectionTitle('Conversões', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-amber-600 block">{stats.peopleEvangelized || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-500">{getSectionTitle('Evangelizados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-amber-600 block">{stats.groupsStarted || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-500">{getSectionTitle('Discipulados', data)}</span>
          </div>
          <div>
            <span className="text-base font-bold font-mono text-amber-600 block">{stats.childrenReached || 0}</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-500">{getSectionTitle('Crianças', data)}</span>
          </div>
        </div>
      )}

      {/* Content Text Grid */}
      <div className="grid grid-cols-12 gap-5 flex-1 overflow-hidden mb-4">
        <div className="col-span-7 space-y-3">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <h3 className="text-xs font-bold uppercase text-slate-900 border-b pb-1 mb-1.5">{getSectionTitle('Resumo das Atividades', data)}</h3>
            <p className="text-[11.5px] text-slate-700 leading-relaxed text-justify">{overview}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10.5px]">
            {evangelismText && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <h4 className="font-bold text-slate-900 uppercase mb-0.5">{getSectionTitle('Evangelismo', data)}</h4>
                <p className="text-slate-600">{evangelismText}</p>
              </div>
            )}
            {discipleshipText && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <h4 className="font-bold text-slate-900 uppercase mb-0.5">{getSectionTitle('Discipulado', data)}</h4>
                <p className="text-slate-600">{discipleshipText}</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-5 space-y-3">
          {testimoniesText && (
            <div className="bg-amber-100/60 border border-amber-300 p-3 rounded-xl italic text-[11px] text-amber-950">
              “{testimoniesText}”
            </div>
          )}

          {prayerRequests && (
            <div className="bg-white p-3 rounded-xl border border-slate-200 text-[10.5px]">
              <h4 className="font-bold uppercase text-slate-900 mb-1">{getSectionTitle('Motivos de Oração', data)}</h4>
              <p className="text-slate-600 whitespace-pre-line">{prayerRequests}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
        {pixKey && (
          <div className="flex items-center gap-2">
            <QRCodeSVG value={pixKey} size={36} />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block">{getSectionTitle('PIX DE OFERTA', data)}</span>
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
