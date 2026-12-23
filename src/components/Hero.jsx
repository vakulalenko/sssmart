import React, { useState, useEffect } from 'react';
import { Cpu, Droplets, Lock, ShieldCheck } from 'lucide-react';
import { HERO_SLOGANS } from '../data/landingData';

export default function Hero({ onOpenModal }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);

  const changeSlide = (nextIndex) => {
    if (nextIndex === activeSlide) return;
    setPrevSlide(activeSlide);
    setActiveSlide(nextIndex);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setPrevSlide(activeSlide);
      setActiveSlide((prev) => (prev + 1) % HERO_SLOGANS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  return (
    <section
      id="top"
      className="relative pt-14 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32 overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Плавающий виджет 1: Edge Hub */}
        <div
          className="hidden md:flex hero-float-1 absolute -top-6 left-4 lg:left-10 items-center gap-3 backdrop-blur-md border px-4 py-3 rounded-2xl"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF6329] to-[#FFC002] flex items-center justify-center text-white">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Edge Hub v2
            </div>
            <div className="text-sm font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              18 мс локально
            </div>
          </div>
        </div>

        {/* Плавающий виджет 2: Влажность почвы */}
        <div
          className="hidden md:flex hero-float-2 absolute -top-4 right-4 lg:right-12 items-center gap-3 backdrop-blur-md border px-4 py-3 rounded-2xl"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Почва • Теплица
            </div>
            <div className="text-sm font-bold">Влажность 64%</div>
          </div>
        </div>

        {/* Плавающий виджет 3: Ворота */}
        <div
          className="hidden lg:flex hero-float-3 absolute -bottom-12 left-14 items-center gap-3 backdrop-blur-md border px-4 py-3 rounded-2xl"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF27F5] to-[#FF6329] flex items-center justify-center text-white">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Въездная группа
            </div>
            <div className="text-sm font-bold">Ворота закрыты</div>
          </div>
        </div>

        {/* Плавающий виджет 4: Offline */}
        <div
          className="hidden lg:flex hero-float-4 absolute -bottom-10 right-16 items-center gap-3 backdrop-blur-md border px-4 py-3 rounded-2xl"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Связь с облаком
            </div>
            <div className="text-sm font-bold text-emerald-500">Не требуется</div>
          </div>
        </div>

        {/* Центральный контент */}
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-semibold mb-8"
            style={{
              backgroundColor: 'var(--pill-bg)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#FF6329]" />
            Автономная автоматизация загородного участка
          </div>

          {/* Стэк слоганов с плавным переходом */}
          <h1 className="slogan-container min-h-[140px] sm:min-h-[168px] lg:min-h-[196px] mb-5">
            {HERO_SLOGANS.map((text, idx) => {
              let stateClass = '';
              if (idx === activeSlide) stateClass = 'active';
              else if (idx === prevSlide) stateClass = 'exit';

              return (
                <span
                  key={text}
                  className={`slogan-item ${stateClass} text-4xl sm:text-6xl lg:text-[66px] font-black tracking-tight leading-[1.05]`}
                >
                  {text}
                </span>
              );
            })}
          </h1>

          {/* Индикаторы слайдов */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {HERO_SLOGANS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Слайд ${idx + 1}`}
                onClick={() => changeSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide ? 'w-8 bg-[#FF6329]' : 'w-2.5'
                }`}
                style={idx !== activeSlide ? { backgroundColor: 'var(--toggle-off)' } : undefined}
              />
            ))}
          </div>

          <p
            className="text-xl sm:text-2xl lg:text-3xl font-bold mb-10"
            style={{ color: 'var(--text-secondary)' }}
          >
            с системой <span style={{ color: 'var(--text-primary)' }}>Умная Дача</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenModal('Индивидуальный расчёт комплекта')}
              className="kit-btn-primary w-full sm:w-auto px-9 py-4 sm:py-5 rounded-full text-base sm:text-lg font-extrabold tracking-tight cursor-pointer"
            >
              Собрать комплект бесплатно
            </button>
            <a
              href="#demo"
              className="w-full sm:w-auto px-8 py-4 sm:py-5 rounded-full text-base sm:text-lg font-bold border transition-all"
              style={{
                backgroundColor: 'var(--pill-bg)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              Протестировать пульт
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}