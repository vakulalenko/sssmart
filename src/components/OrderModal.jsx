import React, { useState, useEffect, useRef, useId } from 'react';
import { X, Check } from 'lucide-react';

export default function OrderModal({ isOpen, configText, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [task, setTask] = useState('Комплексная автоматизация всего участка');
  const [errors, setErrors] = useState({ name: false, phone: false });
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef(null);
  const nameId = useId();
  const phoneId = useId();
  const taskId = useId();

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({ name: false, phone: false });
      const focusTimer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);
      return () => clearTimeout(focusTimer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameErr = name.trim().length < 2;
    const phoneErr = phone.trim().length < 5;
    setErrors({ name: nameErr, phone: phoneErr });

    if (!nameErr && !phoneErr) {
      setSubmitted(true);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
    >
      <div
        className="border w-full max-w-lg rounded-[2rem] p-6 sm:p-9 relative shadow-2xl transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer"
          style={{ backgroundColor: 'var(--pill-bg)' }}
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#FF6329]/15 text-[#FF6329] text-xs font-extrabold uppercase tracking-wider mb-3">
              Бесплатный подбор конфигурации
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              Подключить Умную Дачу
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              Комплектация: {configText || 'Стартовый комплект «Умная Дача»'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor={nameId}
                  className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Ваше имя
                </label>
                <input
                  ref={nameInputRef}
                  id={nameId}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Алексей"
                  className="w-full px-4 py-3.5 rounded-2xl border focus:outline-none focus:border-[#FF6329] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: 'var(--border-subtle)',
                  }}
                />
                {errors.name && (
                  <p className="text-xs text-rose-500 mt-1 font-medium">
                    Пожалуйста, укажите ваше имя
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={phoneId}
                  className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Телефон или Telegram
                </label>
                <input
                  id={phoneId}
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67 или @username"
                  className="w-full px-4 py-3.5 rounded-2xl border focus:outline-none focus:border-[#FF6329] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: 'var(--border-subtle)',
                  }}
                />
                {errors.phone && (
                  <p className="text-xs text-rose-500 mt-1 font-medium">
                    Укажите корректный телефон или ник в Telegram
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={taskId}
                  className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Что планируете автоматизировать?
                </label>
                <select
                  id={taskId}
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl border focus:outline-none focus:border-[#FF6329] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <option value="Отопление и защита от замерзания">
                    Отопление и защита от замерзания
                  </option>
                  <option value="Автополив участка и теплица">
                    Автополив участка и теплица
                  </option>
                  <option value="Ворота, освещение и периметр">
                    Ворота, освещение и периметр
                  </option>
                  <option value="Комплексная автоматизация всего участка">
                    Комплексная автоматизация всего участка
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="kit-btn-primary w-full py-4 rounded-full text-base font-extrabold tracking-tight mt-2 cursor-pointer"
              >
                Получить расчёт комплекта
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-5">
              <Check className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black mb-2">Заявка принята!</h3>
            <p
              className="text-sm sm:text-base mb-6"
              style={{ color: 'var(--text-secondary)' }}
            >
              Инженер Умной Дачи подготовит схему подключения под ваш участок и свяжется с вами в течение 15 минут.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="kit-btn-contrast px-8 py-3.5 rounded-full font-bold text-sm cursor-pointer"
            >
              Вернуться на сайт
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
