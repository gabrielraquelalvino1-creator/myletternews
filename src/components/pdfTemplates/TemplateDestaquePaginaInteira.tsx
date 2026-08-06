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

export const TemplateDestaquePaginaInteira: React.FC<Props> = ({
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
    pixName,
    contactEmail,
    contactPhone,
    socialInstagram,
    primaryColor,
    photos = [],
    stats = {},
  } = data;

  const heroPhoto = photos[0] || { id: 'p0', url: data.coverPhotoUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop' };
  const subPhotos = photos.slice(1, 4);

  return (
    <div className="w-[800px] h-[1131px] bg-white text-slate-900 font-sans flex flex-col justify-between shadow-2xl relative overflow-hidden select-none">
      {/* Full Bleed Top Hero Banner (400px height) */}
      <div className="relative w-full h-[380px] bg-slate-900 overflow-hidden shrink-0">
        <SmartPhotoFrame
          photo={heroPhoto}
          isEditingLayout={isEditingLayout}
          onUpdatePhoto={onUpdatePhoto}
          photoLabel={getSectionTitle('Hero Página Inteira', data)}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />

        {/* Hero Title & Subtitle Badge */}
        <div className="absolute bottom-6 inset-x-8 text-white z-10 pointer-events-none">
          <span
            className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono mb-2"
            style={{ backgroundColor: primaryColor, color: '#ffffff' }}
          >
            {month} {year} • IMPACTO GLOBAL
          </span>
          <h1 className="text-3xl font-serif font-bold text-white leading-tight drop-shadow-md">{title}</h1>
          <p className="text-sm text-slate-200 mt-1 font-serif italic">{subtitle || `${missionaryName} em ${location}`}</p>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-8 space-y-4 flex-1 overflow-hidden flex flex-col justify-between">
        {/* Stats Strip */}
        {shouldShowStats(data) && (
          <div className="grid grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
            <div>
              <span className="text-base font-bold font-serif text-slate-900 block">{stats.soulsSaved || 0}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">{getSectionTitle('Conversões', data)}</span>
            </div>
            <div>
              <span className="text-base font-bold font-serif text-slate-900 block">{stats.peopleEvangelized || 0}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">{getSectionTitle('Alcançados', data)}</span>
            </div>
            <div>
              <span className="text-base font-bold font-serif text-slate-900 block">{stats.groupsStarted || 0}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">{getSectionTitle('Discipulados', data)}</span>
            </div>
            <div>
              <span className="text-base font-bold font-serif text-slate-900 block">{stats.childrenReached || 0}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">{getSectionTitle('Crianças', data)}</span>
            </div>
          </div>
        )}

        {/* Text Grid */}
        <div className="grid grid-cols-12 gap-6 flex-1 overflow-hidden">
          <div className="col-span-7 space-y-3">
            <div>
              <h2 className="text-sm font-serif font-bold uppercase text-slate-900 border-b pb-1 mb-2">
                {getSectionTitle('Resumo Missionário', data)}
              </h2>
              <p className="text-justify text-slate-700 text-[11.5px] leading-relaxed">{overview}</p>
            </div>

            {testimoniesText && (
              <div className="bg-slate-50 border-l-4 border-amber-500 p-3 text-slate-800 text-[11px] italic rounded-r-lg">
                “{testimoniesText}”
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-[10.5px]">
              {evangelismText && (
                <div>
                  <h4 className="font-bold text-slate-900 uppercase border-b pb-0.5 mb-1">{getSectionTitle('Evangelismo', data)}</h4>
                  <p className="text-slate-600">{evangelismText}</p>
                </div>
              )}
              {discipleshipText && (
                <div>
                  <h4 className="font-bold text-slate-900 uppercase border-b pb-0.5 mb-1">{getSectionTitle('Discipulado', data)}</h4>
                  <p className="text-slate-600">{discipleshipText}</p>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-5 space-y-3">
            {/* Supporting Photos */}
            {subPhotos.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase text-slate-900 mb-2">{getSectionTitle('Imagens de Apoio', data)}</h3>
                <div className="grid grid-cols-2 gap-2 h-28">
                  {subPhotos.map((p, idx) => (
                    <div key={p.id || idx} className="rounded-lg overflow-hidden border border-slate-200 shadow-xs relative bg-slate-900">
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
              </div>
            )}

            {prayerRequests && (
              <div className="bg-amber-50/60 border border-amber-200 p-3 rounded-xl text-[10.5px] text-amber-950">
                <h4 className="font-serif font-bold uppercase text-amber-900 mb-1">{getSectionTitle('Pedidos de Oração', data)}</h4>
                <p className="whitespace-pre-line text-slate-700">{prayerRequests}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
          {pixKey && (
            <div className="flex items-center gap-2.5">
              <QRCodeSVG value={pixKey} size={40} />
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-400 block">{getSectionTitle('PIX DE APOIO', data)}</span>
                <span className="font-mono font-bold text-slate-900">{pixKey}</span>
              </div>
            </div>
          )}
          <div className="text-right">
            <p className="font-bold text-slate-900">{missionaryName}</p>
            <p className="text-[10px] text-slate-500">{contactEmail} • {contactPhone}</p>
            <p className="text-[10px] text-blue-700 font-semibold">{socialInstagram}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
