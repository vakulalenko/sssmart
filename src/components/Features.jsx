import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PLATFORM_MODULES } from '../data/landingData';

function ModuleIllustration({ id }) {
  switch (id) {
    case 'core':
      return (
        <svg className="w-28 h-28" viewBox="0 0 120 120" fill="none">
          <rect x="22" y="22" width="76" height="76" rx="20" fill="#23252E" stroke="#FF6329" strokeWidth="2.5" />
          <rect x="38" y="38" width="44" height="44" rx="10" fill="url(#coreGradReact)" />
          <circle cx="60" cy="60" r="8" fill="#17181D" />
          <path
            d="M44 12v10M60 12v10M76 12v10M44 98v10M60 98v10M76 98v10M12 44h10M12 60h10M12 76h10M98 44h10M98 60h10M98 76h10"
            stroke="#FF6329"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="coreGradReact" x1="38" y1="38" x2="82" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF6329" />
              <stop offset="1" stopColor="#FFC002" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'climate':
      return (
        <svg className="w-28 h-28" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="42" fill="#23252E" stroke="#FFC002" strokeWidth="2.5" />
          <path d="M60 32v40" stroke="#FF6329" strokeWidth="8" strokeLinecap="round" />
          <circle cx="60" cy="76" r="12" fill="#FF6329" />
          <path
            d="M78 44h10M78 56h7M78 68h10"
            stroke="#9CA3AF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'garden':
      return (
        <svg className="w-32 h-32 shrink-0" viewBox="0 0 140 120" fill="none">
          <rect x="14" y="20" width="112" height="80" rx="20" fill="#23252E" stroke="#34D399" strokeWidth="2" />
          <path d="M48 38C48 38 34 55 34 65a14 14 0 0 0 28 0c0-10-14-27-14-27z" fill="#34D399" />
          <path d="M90 48c0 9-7 16-16 16 0-9 7-16 16-16z" fill="#10B981" />
          <path d="M90 48c0 9 7 16 16 16 0-9-7-16-16-16z" fill="#6EE7B7" />
          <path d="M90 64v18" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'sockets':
      return (
        <svg className="w-28 h-28" viewBox="0 0 120 120" fill="none">
          <rect x="24" y="24" width="72" height="72" rx="18" fill="#23252E" stroke="#FF27F5" strokeWidth="2.5" />
          <path d="M64 34L44 64h16l-4 22 20-30H60l4-22z" fill="#FF27F5" />
        </svg>
      );

    case 'access':
      return (
        <svg className="w-28 h-28" viewBox="0 0 120 120" fill="none">
          <rect x="20" y="32" width="36" height="56" rx="8" fill="#23252E" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="64" y="32" width="36" height="56" rx="8" fill="#23252E" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="48" cy="60" r="3.5" fill="#38BDF8" />
          <circle cx="72" cy="60" r="3.5" fill="#38BDF8" />
        </svg>
      );

    case 'security':
      return (
        <svg className="w-32 h-32 shrink-0" viewBox="0 0 140 120" fill="none">
          <rect x="22" y="24" width="96" height="72" rx="18" fill="#23252E" stroke="#FB7185" strokeWidth="2" />
          <circle cx="70" cy="60" r="20" fill="#17181D" stroke="#FB7185" strokeWidth="3" />
          <circle cx="70" cy="60" r="8" fill="#FB7185" />
          <circle cx="98" cy="38" r="4" fill="#34D399" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Features() {
  const [flippedIds, setFlippedIds] = useState({});

  const toggleCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="features"
      className="features-surface py-20 sm:py-28 lg:py-32 rounded-[2rem] sm:rounded-[3rem] -mt-6 relative z-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/15 text-white text-xs font-extrabold uppercase tracking-wider mb-4">
              Наведите или нажмите на карточку для детализации
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.06] text-white">
              Технологическая платформа для автономного управления участком
            </h2>
          </div>
          <p className="text-lg sm:text-xl font-semibold text-white/90 max-w-md">
            С локальным сервером, поддержкой датчиков и понятным веб-интерфейсом
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PLATFORM_MODULES.map((mod) => {
            const isFlipped = Boolean(flippedIds[mod.id]);
            return (
              <div
                key={mod.id}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(mod.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(mod.id);
                  }
                }}
                className={`flip-card ${isFlipped ? 'flipped' : ''} ${
                  mod.wide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flip-card-inner">
                  {/* Лицевая сторона */}
                  <div className="flip-front p-7 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${mod.badgeColor}`}
                      >
                        {mod.badge}
                      </span>
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: 'var(--pill-bg)' }}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {mod.wide ? (
                      <>
                        <div className="my-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                          <div className="max-w-md">
                            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
                              {mod.title}
                            </h3>
                            <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                              {mod.subtitle}
                            </p>
                          </div>
                          <ModuleIllustration id={mod.id} />
                        </div>
                        <div
                          className="flex flex-wrap items-center gap-3 text-xs font-semibold"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {mod.highlights?.map((h, i) => (
                            <React.Fragment key={h}>
                              {i > 0 && <span>•</span>}
                              <span>{h}</span>
                            </React.Fragment>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="my-4 flex justify-center">
                          <ModuleIllustration id={mod.id} />
                        </div>
                        <h3 className="text-2xl font-extrabold tracking-tight">{mod.title}</h3>
                      </>
                    )}
                  </div>

                  {/* Обратная сторона */}
                  <div className="flip-back p-7 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#FD572B] mb-2">
                        Состав модуля
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black mb-5">{mod.title}</h3>
                      <ul
                        className={`gap-3 text-sm sm:text-base font-semibold ${
                          mod.wide ? 'grid grid-cols-1 sm:grid-cols-2' : 'space-y-3'
                        }`}
                      >
                        {mod.items.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-[#FD572B]/15 text-[#FD572B] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-xs font-bold opacity-60">{mod.footer}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}