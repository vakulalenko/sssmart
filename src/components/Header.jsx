import React, { useState } from 'react';
import { Home, Sun, Moon, Menu, X } from 'lucide-react';

export default function Header({ theme, onToggleTheme, onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#benefits', label: 'Преимущества' },
    { href: '#features', label: 'Возможности' },
    { href: '#advantages', label: 'Плюсы' },
    { href: '#demo', label: 'Сценарии' },
    { href: '#team', label: 'Команда' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Логотип */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6329] to-[#FD572B] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Home className="w-5 h-5 text-white" strokeWidth={2.4} />
          </div>
          <span className="font-black text-lg sm:text-xl tracking-tight uppercase">
            УМНАЯ ДАЧА
          </span>
        </a>

        {/* Навигация Desktop */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#FF6329] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Действия и переключатель темы Desktop */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Переключить тему"
            title={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--pill-bg)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FFC002]" />
            ) : (
              <Moon className="w-4 h-4 text-[#FF6329]" />
            )}
          </button>

          <a
            href="#budget"
            className="px-5 py-2.5 rounded-full text-sm font-semibold border transition-all"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            Комплекты
          </a>

          <button
            type="button"
            onClick={() => onOpenModal('Стартовый комплект «Умная Дача»')}
            className="kit-btn-contrast px-5 py-2.5 rounded-full text-sm font-bold shadow-sm cursor-pointer"
          >
            Подключить
          </button>
        </div>

        {/* Кнопки Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Переключить тему"
            className="sm:hidden p-2.5 rounded-xl border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--pill-bg)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-[#FFC002]" />
            ) : (
              <Moon className="w-5 h-5 text-[#FF6329]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Открыть меню"
            className="p-2.5 rounded-xl border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--pill-bg)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Выпадающее мобильное меню */}
      {mobileOpen && (
        <div
          className="lg:hidden border-b px-4 pt-4 pb-6 space-y-4"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <nav className="flex flex-col space-y-2 text-base font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl hover:bg-[#FF6329]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="#budget"
              onClick={() => setMobileOpen(false)}
              className="text-center py-3 rounded-full text-sm font-semibold border"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              Комплекты
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('Стартовый комплект «Умная Дача»');
              }}
              className="kit-btn-contrast py-3 rounded-full text-sm font-bold cursor-pointer"
            >
              Подключить
            </button>
          </div>
        </div>
      )}
    </header>
  );
}