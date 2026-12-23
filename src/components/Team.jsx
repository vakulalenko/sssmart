import React from 'react';
import { TEAM_AWARDS } from '../data/landingData';

export default function Team({ onOpenModal }) {
  return (
    <section
      id="team"
      className="pb-24 sm:pb-32 pt-2 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-section-alt)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[2rem] sm:rounded-[2.75rem] p-7 sm:p-11 lg:p-14 border transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 border"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--border-subtle)',
                  color: '#FF6329',
                }}
              >
                Команда разработчиков «Умная Дача»
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]">
                Инженеры и разработчики из <span className="text-[#FF6329]">Ухты</span>
              </h2>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Мы создаём надёжную автономную автоматику для реальных северных и загородных условий — от прошивки контроллеров до веб-интерфейса и телеметрии.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {TEAM_AWARDS.map((award) => (
              <div
                key={award.title}
                className="border rounded-[1.75rem] p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                style={{
                  backgroundColor: 'var(--bg-input)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase ${award.badgeClass}`}>
                    {award.badge}
                  </span>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {award.org}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold mb-2">{award.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{
              backgroundColor: 'var(--bg-input)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {['Embedded & IoT', 'Python & Edge-логика', 'Автоматизация климата и полива', 'Web-пульт и телеметрия'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg"
                    style={{ backgroundColor: 'var(--pill-bg)' }}
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('Консультация с командой разработчиков «Умная Дача»')}
              className="kit-btn-contrast shrink-0 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm cursor-pointer"
            >
              Связаться с командой
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}