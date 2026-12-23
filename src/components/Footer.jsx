import React from 'react';
import { Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="border-t pt-16 pb-12 rounded-t-[2rem] sm:rounded-t-[3rem] -mt-6 relative z-10 transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <a href="#top" className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6329] to-[#FD572B] flex items-center justify-center">
                <Home className="w-5 h-5 text-white" strokeWidth={2.4} />
              </div>
              <span className="font-black text-lg tracking-tight uppercase">УМНАЯ ДАЧА</span>
            </a>
            <p className="text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              Автономная платформа автоматизации загородного дома и участка без облачных подписок.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-6 text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a href="#benefits" className="hover:text-[#FF6329] transition-colors">Преимущества</a>
            <a href="#features" className="hover:text-[#FF6329] transition-colors">Возможности</a>
            <a href="#advantages" className="hover:text-[#FF6329] transition-colors">Плюсы</a>
            <a href="#demo" className="hover:text-[#FF6329] transition-colors">Демо-пульт</a>
            <a href="#team" className="hover:text-[#FF6329] transition-colors">Команда</a>
            <a href="#budget" className="hover:text-[#FF6329] transition-colors">Комплекты</a>
            <a href="#faq" className="hover:text-[#FF6329] transition-colors">FAQ</a>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <div>© 2026 Платформа «Умная Дача». Локальный Edge-контроль.</div>
          <div>Работает автономно • Без абонентской платы</div>
        </div>
      </div>
    </footer>
  );
}