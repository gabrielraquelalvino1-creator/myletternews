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

export const TemplateRevistaAtualidades: React.FC<Props> = ({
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

  const photo1 = photos[0]?.url;
  const photo2 = photos[1]?.url;
  const photo3 = photos[2]?.url;

  return (
    <div className="w-[800px] h-[1131px] bg-white text-slate-800 font-sans p-7 flex flex-col justify-between shadow-2xl relative border border-slate-200 overflow-hidden select-none text-[12px] leading-relaxed">
      {/* Magazine Header Banner */}
      <div
        className="p-4 -mx-7 -mt-7 mb-4 flex justify-between items-end border-b-4 shrink-0"
        style={{ backgroundColor: '#0f172a', color: '#ffffff', borderColor: secondaryColor }}
      >
        <div>
          <span className="text-[9.5px] tracking-widest font-bold uppercase block" style={{ color: '#fbbf24' }}>
            {getSectionTitle('REVISTA INFORMATIVA MISSIONÁRIA', data)}
          </span>
          <h1 className="text-xl font-bold font-serif leading-tight text-white">{title}</h1>
          {subtitle && <p className="text-[11px] text-slate-300">{subtitle}</p>}
        </div>
        <div className="text-right">
          <div className="text-base font-serif font-bold text-amber-400">{month} {year}</div>
          <div className="text-[11px] text-slate-300">{missionaryName} • {location}</div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-12 gap-4 mb-3 flex-1 overflow-hidden">
        {/* Left Column (Main Story) */}
        <div className="col-span-8 space-y-3">
          {/* Main Story Block */}
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wide border-b-2 pb-0.5 mb-2" style={{ borderColor: primaryColor }}>
              {getSectionTitle('Ação Missionária em Foco', data)}
            </h2>
            
            {/* Float Photo Left */}
            {photo1 && (
              <div className="float-left w-1/2 mr-3 mb-1.5 rounded border border-slate-200 shadow-xs overflow-hidden bg-slate-900">
                <div className="h-32 w-full">
                  <SmartPhotoFrame
                    photo={photos[0]}
                    fallbackUrl={photo1}
                    isEditingLayout={isEditingLayout}
                    onUpdatePhoto={onUpdatePhoto}
                    photoLabel={getSectionTitle('Foto Principal', data)}
                    className="w-full h-full"
                    bgColor="bg-slate-900"
                  />
                </div>
                {photos[0]?.caption && !isEditingLayout && (
                  <p className="p-1 text-[8.5px] bg-slate-100 text-slate-600 leading-tight">{photos[0].caption}</p>
                )}
              </div>
            )}

            <p className="text-slate-700 text-justify text-[11px] leading-relaxed break-words">{overview}</p>
          </div>

          {/* Callout Pastoral Quote */}
          {pastoralMessage && (
            <div
              className="p-3 rounded-r-lg border-l-4 my-2 shadow-xs clear-both"
              style={{ backgroundColor: `${primaryColor}0d`, borderColor: primaryColor }}
            >
              <p className="font-serif italic text-[11px] font-semibold" style={{ color: primaryColor }}>
                "{pastoralMessage}"
              </p>
            </div>
          )}

          {/* Secondary Story with Float Right Photo */}
          <div className="space-y-2">
            <h3 className="font-bold text-[11px] uppercase text-slate-900 border-b pb-0.5">{getSectionTitle('Evangelismo & Discipulado', data)}</h3>
            
            {photo2 && (
              <div className="float-right w-5/12 ml-3 mb-1.5 rounded border border-slate-200 shadow-xs overflow-hidden bg-slate-900">
                <div className="h-24 w-full">
                  <SmartPhotoFrame
                    photo={photos[1]}
                    fallbackUrl={photo2}
                    isEditingLayout={isEditingLayout}
                    onUpdatePhoto={onUpdatePhoto}
                    photoLabel="Foto 2"
                    className="w-full h-full"
                    bgColor="bg-slate-900"
                  />
                </div>
                {photos[1]?.caption && !isEditingLayout && (
                  <p className="p-1 text-[8.5px] bg-slate-100 text-slate-600 leading-tight">{photos[1].caption}</p>
                )}
              </div>
            )}

            {evangelismText && <p className="text-slate-700 text-justify text-[10.5px] break-words">{evangelismText}</p>}
            {discipleshipText && <p className="text-slate-700 text-justify text-[10.5px] break-words">{discipleshipText}</p>}
          </div>

          {/* Children & Testimonials */}
          {childrenMinistryText && (
            <div className="bg-amber-50/60 p-2.5 rounded-md border border-amber-200/60 clear-both">
              <h4 className="font-bold text-[11px] text-amber-900 uppercase mb-0.5">{getSectionTitle('Ministério Infantil', data)}</h4>
              <p className="text-[10.5px] text-slate-700 break-words">{childrenMinistryText}</p>
            </div>
          )}
        </div>

        {/* Right Sidebar (Stats & Side Info) */}
        <div className="col-span-4 space-y-3">
          {/* Stats Box */}
          {shouldShowStats(data) && (
            <div className="rounded-lg border p-2.5 text-center shadow-xs" style={{ borderColor: primaryColor, backgroundColor: `${primaryColor}05` }}>
              <h3 className="font-bold text-[11px] uppercase tracking-wider mb-1.5" style={{ color: primaryColor }}>
                {getSectionTitle('Estatísticas do Mês', data)}
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="bg-white p-1 rounded border border-slate-200 shadow-xs">
                  <span className="block text-base font-bold font-serif" style={{ color: primaryColor }}>{stats.soulsSaved || 0}</span>
                  <span className="text-[9px] text-slate-500 uppercase font-semibold">{getSectionTitle('Decisões por Cristo', data)}</span>
                </div>
                <div className="bg-white p-1 rounded border border-slate-200 shadow-xs">
                  <span className="block text-base font-bold font-serif text-slate-800">{stats.peopleEvangelized || 0}</span>
                  <span className="text-[9px] text-slate-500 uppercase font-semibold">{getSectionTitle('Pessoas Alcançadas', data)}</span>
                </div>
                <div className="bg-white p-1 rounded border border-slate-200 shadow-xs">
                  <span className="block text-base font-bold font-serif text-slate-800">{stats.childrenReached || 0}</span>
                  <span className="text-[9px] text-slate-500 uppercase font-semibold">{getSectionTitle('Crianças Atendidas', data)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Extra Photo */}
          {photo3 && (
            <div className="rounded overflow-hidden border border-slate-200 shadow-xs bg-slate-900">
              <div className="h-24 w-full">
                <SmartPhotoFrame photo={photos[2]} fallbackUrl={photo3} className="w-full h-full" bgColor="bg-slate-900" />
              </div>
              {photos[2]?.caption && <p className="p-1 text-[8.5px] bg-slate-50 text-slate-600">{photos[2].caption}</p>}
            </div>
          )}

          {/* Testimonies Box */}
          {testimoniesText && (
            <div className="border border-slate-200 rounded p-2.5 bg-slate-50">
              <h4 className="font-bold text-[11px] uppercase text-slate-900 mb-0.5">{getSectionTitle('Testemunho', data)}</h4>
              <p className="text-[10px] text-slate-600 italic break-words">“{testimoniesText}”</p>
            </div>
          )}

          {/* Prayer & Gratitude */}
          <div className="border border-slate-200 rounded p-2.5 bg-amber-50/40">
            <h4 className="font-bold text-[11px] uppercase text-amber-900 mb-0.5">{getSectionTitle('Intercessão & Gratidão', data)}</h4>
            {prayerRequests && <div className="text-[10px] text-slate-700 whitespace-pre-line mb-1 break-words">{prayerRequests}</div>}
            {gratitudeList && <div className="text-[10px] text-slate-700 whitespace-pre-line border-t pt-1 border-amber-200 break-words">{gratitudeList}</div>}
          </div>
        </div>
      </div>

      {/* Footer Banner */}
      <div className="mt-auto pt-3 border-t-2 border-slate-900 flex items-center justify-between text-xs text-slate-600 -mx-7 -mb-7 p-4 bg-slate-100 shrink-0">
        <div className="flex items-center gap-3">
          {pixKey && (
            <>
              <QRCodeSVG value={pixKey} size={42} />
              <div>
                <span className="text-[8.5px] uppercase font-bold text-slate-500 block">{getSectionTitle('CONTRIBUIÇÃO MISSIONÁRIA (PIX)', data)}</span>
                <span className="font-mono font-bold text-slate-900 block text-[11px]">{pixKey}</span>
                <span className="text-[9.5px] text-slate-600">{pixName}</span>
              </div>
            </>
          )}
        </div>
        <div className="text-right">
          <p className="font-bold text-slate-900 text-xs">{missionaryName}</p>
          <p className="text-[10px] text-slate-500">{contactEmail} • {contactPhone}</p>
          <p className="text-[10px] text-blue-700 font-medium">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
