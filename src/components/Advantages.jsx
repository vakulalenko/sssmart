import React from 'react';
import { ADVANTAGES_LIST } from '../data/landingData';

export default function Advantages() {
  return (
    <section
      id="advantages"
      className="pt-24 pb-20 sm:pt-32 sm:pb-24 -mt-6 relative z-10 border-b transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-section-alt)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#FF6329] mb-3">
              Практичность без компромиссов
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08]">
              Плюсы в установке и повседневной работе
            </h2>
          </div>
          <p className="text-base sm:text-lg max-w-md" style={{ color: 'var(--text-secondary)' }}>
            Продумали монтаж и эксплуатацию так, чтобы запуск системы не превращался в затяжную стройку.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ADVANTAGES_LIST.map((adv) => (
            <div
              key={adv.step}
              className="rounded-[2rem] p-7 border transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF6329]/15 text-[#FF6329] flex items-center justify-center mb-5 font-display font-black text-lg">
                {adv.step}
              </div>
              <h3 className="text-xl font-extrabold mb-2.5">{adv.title}</h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}