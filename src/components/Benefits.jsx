import React from 'react';
import { Cpu, Wallet, Droplets, Thermometer, Lock, Layers } from 'lucide-react';
import { BENEFITS_LIST } from '../data/landingData';

const ICON_MAP = {
  cpu: Cpu,
  wallet: Wallet,
  droplet: Droplets,
  thermometer: Thermometer,
  lock: Lock,
  layers: Layers,
};

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="py-20 sm:py-28 lg:py-32 rounded-t-[2rem] sm:rounded-t-[3rem] relative z-10 border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-section-alt)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#FF6329] mb-3">
            Архитектура независимости
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08]">
            Зачем сейчас переводить участок на Умную Дачу
          </h2>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {BENEFITS_LIST.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || Cpu;
            return (
              <article
                key={item.id}
                className="snap-center shrink-0 w-[85vw] sm:w-[360px] md:w-auto rounded-[2rem] p-7 sm:p-8 flex flex-col justify-between min-h-[280px] border hover:-translate-y-1.5 transition-all duration-300"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 text-white shadow-md`}
                >
                  <IconComponent className="w-7 h-7" strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight mb-3">{item.title}</h3>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}