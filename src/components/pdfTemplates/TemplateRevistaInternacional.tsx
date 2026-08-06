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

export const TemplateRevistaInternacional: React.FC<Props> = ({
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

  const heroPhoto = photos[0]?.url || data.coverPhotoUrl;
  const gridPhotos = photos.slice(1, 4);

  return (
    <div className="w-[800px] h-[1131px] bg-[#faf8f5] text-slate-900 font-serif p-7 flex flex-col justify-between shadow-2xl relative border border-amber-950/10 overflow-hidden select-none text-[12px] leading-relaxed">
      {/* Editorial Header */}
      <div className="border-b border-t-4 border-slate-900 pt-1.5 pb-2 mb-4 flex justify-between items-center shrink-0" style={{ borderTopColor: primaryColor }}>
        <div>
          <span className="text-[8.5px] uppercase font-sans font-bold tracking-[0.2em] text-slate-500 block">
            {getSectionTitle('INTERNATIONAL MISSIONARY CHRONICLE', data)}
          </span>
          <h2 className="text-lg font-bold italic tracking-tight text-slate-950">{missionaryName}</h2>
          <span className="text-[11px] text-slate-600 font-sans">{location}</span>
        </div>
        <div className="text-right font-sans">
          <span className="text-xs font-bold block uppercase tracking-wider text-slate-900">{month} {year}</span>
          <span className="text-[9.5px] text-slate-500">{getSectionTitle('EDIÇÃO MENSAL', data)}</span>
        </div>
      </div>

      {/* Main Headline */}
      <div className="mb-3.5 text-center max-w-2xl mx-auto shrink-0">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 leading-tight mb-1">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[11px] font-sans text-slate-600 uppercase tracking-widest font-semibold">
            {subtitle}
          </p>
        )}
      </div>

      {/* Wide Hero Photo */}
      {heroPhoto && (
        <div className="mb-3.5 relative rounded-sm overflow-hidden border border-slate-300 shadow-xs shrink-0 bg-slate-900">
          <div className="h-[180px] w-full">
            <SmartPhotoFrame
              photo={photos[0]}
              fallbackUrl={heroPhoto}
              isEditingLayout={isEditingLayout}
              onUpdatePhoto={onUpdatePhoto}
              photoLabel={getSectionTitle('Capa Principal', data)}
              className="w-full h-full"
              bgColor="bg-slate-900"
            />
          </div>
          {photos[0]?.caption && !isEditingLayout && (
            <p className="p-1 bg-slate-900 text-slate-200 text-[9.5px] font-sans italic">
              {photos[0].caption}
            </p>
          )}
        </div>
      )}

      {/* 3-Column Editorial Layout */}
      <div className="grid grid-cols-12 gap-4 mb-3 flex-1 overflow-hidden">
        {/* Column 1: Overview & Testimonial */}
        <div className="col-span-4 border-r border-slate-200 pr-3 space-y-3">
          <h3 className="font-sans font-bold text-[11px] uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5">
            {getSectionTitle('Panorama Geral', data)}
          </h3>
          <p className="text-justify text-slate-800 leading-relaxed text-[11px] break-words">
            <span className="float-left text-2xl font-bold leading-none mr-1" style={{ color: primaryColor }}>
              {overview.charAt(0)}
            </span>
            {overview.slice(1)}
          </p>

          {testimoniesText && (
            <div className="bg-amber-100/40 p-2.5 border-l-2 border-amber-700 font-sans">
              <h4 className="font-bold text-[9.5px] uppercase text-amber-900 mb-0.5">{getSectionTitle('Relato de Vida', data)}</h4>
              <p className="italic text-[10.5px] text-slate-800 break-words">“{testimoniesText}”</p>
            </div>
          )}
        </div>

        {/* Column 2: Ministry Pillars & Photos */}
        <div className="col-span-4 border-r border-slate-200 pr-3 space-y-3">
          <h3 className="font-sans font-bold text-[11px] uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5">
            {getSectionTitle('Frentes de Atuação', data)}
          </h3>
          
          {evangelismText && (
            <div>
              <h4 className="font-bold text-[11px] text-slate-900 mb-0.5">{getSectionTitle('Evangelismo de Campo', data)}</h4>
              <p className="text-[10.5px] text-slate-700 text-justify break-words">{evangelismText}</p>
            </div>
          )}

          {discipleshipText && (
            <div>
              <h4 className="font-bold text-[11px] text-slate-900 mb-0.5">{getSectionTitle('Crescimento & Discipulado', data)}</h4>
              <p className="text-[10.5px] text-slate-700 text-justify break-words">{discipleshipText}</p>
            </div>
          )}

          {gridPhotos[0] && (
            <div className="rounded border border-slate-300 overflow-hidden shadow-xs bg-slate-900 h-20">
              <SmartPhotoFrame photo={gridPhotos[0]} className="w-full h-full" bgColor="bg-slate-900" />
            </div>
          )}
        </div>

        {/* Column 3: Stats, Prayer & PIX */}
        <div className="col-span-4 space-y-3 font-sans">
          <h3 className="font-bold text-[11px] uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5">
            {getSectionTitle('Indicadores & Apoio', data)}
          </h3>

          {/* Stats Table */}
          {shouldShowStats(data) && (
            <div className="bg-slate-900 text-white p-2.5 rounded-sm text-center">
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <div>
                  <span className="block text-base font-bold text-amber-400 font-serif">{stats.soulsSaved || 0}</span>
                  <span className="text-[8.5px] uppercase text-slate-300">{getSectionTitle('Decisões', data)}</span>
                </div>
                <div>
                  <span className="block text-base font-bold text-amber-400 font-serif">{stats.peopleEvangelized || 0}</span>
                  <span className="text-[8.5px] uppercase text-slate-300">{getSectionTitle('Alcançados', data)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Intercession List */}
          {prayerRequests && (
            <div className="border border-slate-200 p-2 rounded bg-white text-[10px]">
              <h4 className="font-bold text-slate-900 uppercase text-[9.5px] mb-0.5">{getSectionTitle('Motivos de Oração', data)}</h4>
              <div className="whitespace-pre-line text-slate-700 break-words">{prayerRequests}</div>
            </div>
          )}

          {/* Next Challenges */}
          {nextChallenges && (
            <div className="border border-slate-200 p-2 rounded bg-white text-[10px]">
              <h4 className="font-bold text-slate-900 uppercase text-[9.5px] mb-0.5">{getSectionTitle('Próximos Desafios', data)}</h4>
              <p className="text-slate-700 break-words">{nextChallenges}</p>
            </div>
          )}
        </div>
      </div>

      {/* Elegant Refined Footer */}
      <div className="mt-auto pt-2.5 border-t-2 border-slate-900 flex justify-between items-center text-xs font-sans text-slate-700 shrink-0">
        <div className="flex items-center gap-3">
          {pixKey && (
            <div className="flex items-center gap-2 bg-white p-1 border border-slate-300 rounded shadow-xs">
              <QRCodeSVG value={pixKey} size={38} />
              <div>
                <span className="text-[8.5px] uppercase font-bold text-slate-500 block">{getSectionTitle('CHAVE PIX', data)}</span>
                <span className="font-mono text-[11px] font-bold text-slate-900">{pixKey}</span>
              </div>
            </div>
          )}
        </div>
        <div className="text-right">
          <p className="font-bold text-slate-900 text-xs">{missionaryName}</p>
          <p className="text-[10px] text-slate-500">{contactEmail} | {contactPhone}</p>
          <p className="text-[10px] text-amber-700 font-semibold">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
