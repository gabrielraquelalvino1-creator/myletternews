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

export const TemplateEditorialModern: React.FC<Props> = ({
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
  const secondaryPhotos = photos.slice(1);

  return (
    <div className="w-[800px] h-[1131px] bg-white text-slate-800 font-sans p-8 flex flex-col justify-between shadow-2xl relative border border-slate-100 overflow-hidden text-[12.5px] leading-relaxed select-none">
      {/* Top Header Bar */}
      <div className="flex justify-between items-center border-b-2 pb-3 mb-4" style={{ borderColor: primaryColor }}>
        <div>
          <span className="uppercase text-[9.5px] font-bold tracking-widest block" style={{ color: '#64748b' }}>
            {getSectionTitle('BOLETIM EDITORIAL MISSIONÁRIO', data)}
          </span>
          <h2 className="text-lg font-serif font-bold leading-tight" style={{ color: '#0f172a' }}>{missionaryName}</h2>
          <p className="text-[11px]" style={{ color: '#475569' }}>{location}</p>
        </div>
        <div className="text-right">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: primaryColor, color: '#ffffff' }}
          >
            {month} {year}
          </span>
        </div>
      </div>

      {/* Main Title Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-serif font-bold leading-tight mb-1 text-slate-900">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs italic font-serif border-l-2 pl-2.5 text-slate-700" style={{ borderColor: secondaryColor }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Hero Cover Image Grid */}
      {coverPhoto && (
        <div className="relative mb-4 rounded-lg overflow-hidden h-[190px] shadow-sm border border-slate-200 shrink-0 bg-slate-900">
          <SmartPhotoFrame
            photo={photos[0] || { id: 'cover', url: coverPhoto }}
            fallbackUrl={coverPhoto}
            isEditingLayout={isEditingLayout}
            onUpdatePhoto={onUpdatePhoto}
            photoLabel={getSectionTitle('Capa Principal', data)}
            alt="Capa"
            className="w-full h-full"
            bgColor="bg-slate-900"
          />
          {photos[0]?.caption && !isEditingLayout && (
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-white pointer-events-none">
              <p className="text-xs font-medium">{photos[0].caption}</p>
            </div>
          )}
        </div>
      )}

      {/* Stats Ribbon */}
      {shouldShowStats(data) && (
        <div
          className="grid grid-cols-4 gap-2 p-2.5 rounded-lg mb-4 text-center text-white shadow-xs shrink-0"
          style={{ backgroundColor: primaryColor }}
        >
          <div>
            <span className="block text-base font-bold font-serif">{stats.soulsSaved || 0}</span>
            <span className="text-[9px] uppercase opacity-80">{getSectionTitle('Decisões', data)}</span>
          </div>
          <div>
            <span className="block text-base font-bold font-serif">{stats.peopleEvangelized || 0}</span>
            <span className="text-[9px] uppercase opacity-80">{getSectionTitle('Evangelizados', data)}</span>
          </div>
          <div>
            <span className="block text-base font-bold font-serif">{stats.groupsStarted || 0}</span>
            <span className="text-[9px] uppercase opacity-80">{getSectionTitle('Discipulados', data)}</span>
          </div>
          <div>
            <span className="block text-base font-bold font-serif">{stats.childrenReached || 0}</span>
            <span className="text-[9px] uppercase opacity-80">{getSectionTitle('Crianças', data)}</span>
          </div>
        </div>
      )}

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-12 gap-5 mb-3 flex-1 overflow-hidden">
        {/* Left Column (Main Articles) */}
        <div className="col-span-7 space-y-3">
          {/* Overview / Mês */}
          <div>
            <h3 className="text-xs font-serif font-bold uppercase tracking-wider text-slate-900 border-b pb-1 mb-1.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: secondaryColor }}></span>
              {getSectionTitle('Resumo do Campo', data)}
            </h3>
            <p className="text-justify text-slate-700 text-[11.5px] leading-relaxed break-words">
              <span
                className="float-left text-3xl font-serif font-bold leading-none mr-1.5 mt-0.5"
                style={{ color: primaryColor }}
              >
                {overview.charAt(0)}
              </span>
              {overview.slice(1)}
            </p>
          </div>

          {/* Testimonies */}
          {testimoniesText && (
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <h4 className="text-[11px] font-serif font-bold uppercase mb-0.5" style={{ color: primaryColor }}>
                {getSectionTitle('Testemunho em Destaque', data)}
              </h4>
              <p className="italic text-slate-700 text-[11px] break-words">“{testimoniesText}”</p>
            </div>
          )}

          {/* Evangelism & Discipleship */}
          <div className="grid grid-cols-2 gap-2.5">
            {evangelismText && (
              <div>
                <h4 className="font-bold text-[11px] text-slate-900 mb-0.5 border-b pb-0.5">{getSectionTitle('Evangelismo', data)}</h4>
                <p className="text-[10.5px] text-slate-600 leading-normal break-words">{evangelismText}</p>
              </div>
            )}
            {discipleshipText && (
              <div>
                <h4 className="font-bold text-[11px] text-slate-900 mb-0.5 border-b pb-0.5">{getSectionTitle('Discipulado', data)}</h4>
                <p className="text-[10.5px] text-slate-600 leading-normal break-words">{discipleshipText}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Side Photos & Requests) */}
        <div className="col-span-5 space-y-3">
          {/* Photos Grid */}
          {secondaryPhotos.length > 0 && (
            <div className="grid grid-cols-2 gap-1.5">
              {secondaryPhotos.slice(0, 4).map((p, i) => (
                <div key={p.id || i} className="h-20 rounded overflow-hidden border border-slate-200 shadow-xs relative group bg-slate-900">
                  <SmartPhotoFrame
                    photo={p}
                    isEditingLayout={isEditingLayout}
                    onUpdatePhoto={onUpdatePhoto}
                    photoLabel={`Foto ${i + 2}`}
                    className="w-full h-full"
                    bgColor="bg-slate-900"
                  />
                  {p.caption && !isEditingLayout && (
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition p-1 text-[8.5px] text-white flex items-end pointer-events-none">
                      {p.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Prayer Requests Box */}
          {prayerRequests && (
            <div className="border border-slate-200 rounded-lg p-2.5 bg-amber-50/40">
              <h4 className="font-serif font-bold text-[11px] uppercase text-amber-900 mb-0.5">{getSectionTitle('Pedidos de Oração', data)}</h4>
              <div className="whitespace-pre-line text-[10.5px] text-slate-700 break-words">{prayerRequests}</div>
            </div>
          )}

          {/* Gratitude & Challenges */}
          {gratitudeList && (
            <div className="border border-slate-200 rounded-lg p-2.5 bg-slate-50">
              <h4 className="font-serif font-bold text-[11px] uppercase text-slate-900 mb-0.5">{getSectionTitle('Motivos de Gratidão', data)}</h4>
              <div className="whitespace-pre-line text-[10.5px] text-slate-700 break-words">{gratitudeList}</div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer & PIX QR Code */}
      <div className="mt-auto pt-3 border-t-2 border-slate-200 flex items-center justify-between text-xs text-slate-600 bg-slate-50 -mx-8 -mb-8 p-4 shrink-0">
        <div className="flex items-center gap-3">
          {pixKey && (
            <div className="bg-white p-1.5 rounded border border-slate-200 shadow-xs flex items-center gap-2.5">
              <QRCodeSVG value={pixKey} size={44} />
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-400 block">{getSectionTitle('APOIE VIA PIX', data)}</span>
                <span className="font-mono font-bold text-slate-900 block text-[11px] select-all">{pixKey}</span>
                <span className="text-[9.5px] text-slate-500">{pixName}</span>
              </div>
            </div>
          )}
        </div>

        <div className="text-right space-y-0.5">
          <p className="font-bold text-slate-900 text-xs">{missionaryName}</p>
          <p className="text-[10.5px]">{contactEmail} | {contactPhone}</p>
          <p className="text-[10.5px] font-medium text-blue-700">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
