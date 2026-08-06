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

export const TemplateRelatorioFotografico: React.FC<Props> = ({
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
    testimoniesText,
    prayerRequests,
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

  const mainPhotos = photos.slice(0, 6);

  return (
    <div className="w-[800px] h-[1131px] bg-white text-slate-800 font-sans p-7 flex flex-col justify-between shadow-2xl relative border border-slate-200 overflow-hidden select-none text-[12px]">
      {/* Top Header */}
      <div className="flex justify-between items-end border-b-2 pb-2.5 mb-3.5 shrink-0" style={{ borderColor: primaryColor }}>
        <div>
          <span className="text-[9.5px] uppercase font-bold text-slate-400 tracking-widest block">
            {getSectionTitle('GALERIA EDITORIAL MISSIONÁRIA', data)}
          </span>
          <h1 className="text-xl font-bold font-serif text-slate-900 leading-tight">{title}</h1>
          <p className="text-[11px] text-slate-500">{subtitle || `${missionaryName} • ${location}`}</p>
        </div>
        <div className="text-right">
          <span
            className="inline-block px-3 py-1 rounded text-xs font-bold text-white uppercase tracking-wider"
            style={{ backgroundColor: primaryColor }}
          >
            {month} {year}
          </span>
        </div>
      </div>

      {/* Summary Box */}
      {overview && (
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-3.5 shrink-0">
          <p className="text-slate-700 text-justify text-[11px] leading-relaxed break-words">{overview}</p>
        </div>
      )}

      {/* Dynamic Asymmetric Photo Gallery Grid */}
      <div className="mb-3.5 space-y-2 flex-1 overflow-hidden">
        <h3 className="font-serif font-bold text-xs text-slate-900 border-b pb-1 uppercase tracking-wider">
          {getSectionTitle('Registros do Campo', data)}
        </h3>

        {mainPhotos.length > 0 ? (
          <div className="grid grid-cols-12 gap-2.5">
            {/* Large Hero Photo */}
            {mainPhotos[0] && (
              <div className="col-span-8 h-48 rounded-lg overflow-hidden border border-slate-200 shadow-xs relative group bg-slate-900">
                <SmartPhotoFrame
                  photo={mainPhotos[0]}
                  isEditingLayout={isEditingLayout}
                  onUpdatePhoto={onUpdatePhoto}
                  photoLabel={getSectionTitle('Foto Destaque', data)}
                  className="w-full h-full"
                  bgColor="bg-slate-900"
                />
                {mainPhotos[0].caption && !isEditingLayout && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-2 text-white text-[9.5px] pointer-events-none">
                    {mainPhotos[0].caption}
                  </div>
                )}
              </div>
            )}

            {/* Side Vertical Photo */}
            {mainPhotos[1] && (
              <div className="col-span-4 h-48 rounded-lg overflow-hidden border border-slate-200 shadow-xs relative group bg-slate-900">
                <SmartPhotoFrame
                  photo={mainPhotos[1]}
                  isEditingLayout={isEditingLayout}
                  onUpdatePhoto={onUpdatePhoto}
                  photoLabel={getSectionTitle('Foto Lateral', data)}
                  className="w-full h-full"
                  bgColor="bg-slate-900"
                />
                {mainPhotos[1].caption && !isEditingLayout && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-2 text-white text-[9.5px] pointer-events-none">
                    {mainPhotos[1].caption}
                  </div>
                )}
              </div>
            )}

            {/* Bottom 3 Grid Photos */}
            {mainPhotos.slice(2, 5).map((p, idx) => (
              <div key={p.id || idx} className="col-span-4 h-32 rounded-lg overflow-hidden border border-slate-200 shadow-xs relative group bg-slate-900">
                <SmartPhotoFrame
                  photo={p}
                  isEditingLayout={isEditingLayout}
                  onUpdatePhoto={onUpdatePhoto}
                  photoLabel={`Foto ${idx + 3}`}
                  className="w-full h-full"
                  bgColor="bg-slate-900"
                />
                {p.caption && !isEditingLayout && (
                  <div className="absolute inset-x-0 bottom-0 bg-black/70 p-1.5 text-white text-[8.5px] line-clamp-2 pointer-events-none">
                    {p.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 border border-dashed rounded">Nenhuma foto adicionada ainda</div>
        )}
      </div>

      {/* Stats Ribbon */}
      {shouldShowStats(data) && (
        <div className="bg-slate-900 text-white p-2.5 rounded-lg grid grid-cols-4 gap-2 text-center mb-3.5 shrink-0">
          <div>
            <span className="block text-base font-bold font-serif text-amber-400">{stats.soulsSaved || 0}</span>
            <span className="text-[8.5px] uppercase text-slate-300">{getSectionTitle('Decisões', data)}</span>
          </div>
          <div>
            <span className="block text-base font-bold font-serif text-amber-400">{stats.peopleEvangelized || 0}</span>
            <span className="text-[8.5px] uppercase text-slate-300">{getSectionTitle('Evangelizados', data)}</span>
          </div>
          <div>
            <span className="block text-base font-bold font-serif text-amber-400">{stats.groupsStarted || 0}</span>
            <span className="text-[8.5px] uppercase text-slate-300">{getSectionTitle('Grupos', data)}</span>
          </div>
          <div>
            <span className="block text-base font-bold font-serif text-amber-400">{stats.childrenReached || 0}</span>
            <span className="text-[8.5px] uppercase text-slate-300">{getSectionTitle('Crianças', data)}</span>
          </div>
        </div>
      )}

      {/* Footer & PIX */}
      <div className="mt-auto pt-3 border-t-2 border-slate-900 flex justify-between items-center text-xs text-slate-600 bg-slate-50 -mx-7 -mb-7 p-4 shrink-0">
        <div className="flex items-center gap-3">
          {pixKey && (
            <div className="bg-white p-1.5 rounded border border-slate-200 flex items-center gap-2.5">
              <QRCodeSVG value={pixKey} size={40} />
              <div>
                <span className="text-[8.5px] uppercase font-bold text-slate-400 block">{getSectionTitle('PIX MISSIONÁRIO', data)}</span>
                <span className="font-mono font-bold text-slate-900 text-[11px] block">{pixKey}</span>
                <span className="text-[9.5px] text-slate-500">{pixName}</span>
              </div>
            </div>
          )}
        </div>

        <div className="text-right">
          <p className="font-bold text-slate-900 text-xs">{missionaryName}</p>
          <p className="text-[10px] text-slate-500">{contactEmail} | {contactPhone}</p>
          <p className="text-[10px] text-blue-700 font-semibold">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
