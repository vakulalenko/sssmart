import React, { useState } from 'react';

const ADDONS = [
  { id: 'gates', label: 'Модуль управления воротами', price: 4900 },
  { id: 'irrigation', label: 'Блок автополива (4 клапана)', price: 6400 },
];

export default function BudgetCalculator({ onOpenModal }) {
  const basePrice = 10000;
  const [selected, setSelected] = useState({ gates: false, irrigation: false });

  const toggleAddon = (id) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalPrice = ADDONS.reduce(
    (acc, item) => (selected[item.id] ? acc + item.price : acc),
    basePrice
  );

  const handleOrder = () => {
    const chosen = ADDONS.filter((a) => selected[a.id]).map((a) => a.label);
    const summary = ['Комплект «Старт»', ...chosen].join(' + ');
    onOpenModal(`${summary} (${totalPrice.toLocaleString('ru-RU')} ₽)`);
  };

  return (
    <section
      id="budget"
      className="py-20 sm:py-28 rounded-t-[2rem] sm:rounded-t-[3rem] border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-section-alt)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[2rem] sm:rounded-[2.75rem] p-7 sm:p-12 lg:p-16 border transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Состав комплекта */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6329]/15 text-[#FF6329] text-xs font-extrabold uppercase tracking-wider mb-5">
                Готовое решение для быстрого старта
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] mb-5">
                Стартовый комплект <span className="text-[#FF6329]">«Старт»</span>
              </h2>
              <p
                className="text-base sm:text-lg leading-relaxed mb-8 max-w-2xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                Оптимальный набор оборудования с предустановленной системой Умная Дача. Монтируется в стандартный электрощит за 1 час и сразу работает автономно.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { num: '1', title: 'Центральный контроллер', desc: 'DIN-рейка, Ethernet + Wi-Fi + Zigbee', bg: 'bg-[#FF6329]' },
                  { num: '4', title: '4 умных силовых реле', desc: 'Для котла, конвекторов, света и насоса', bg: 'bg-[#FF6329]' },
                  { num: '3', title: '3 датчика климата и протечки', desc: 'Беспроводные, батарея до 3 лет', bg: 'bg-[#FF6329]' },
                  { num: '∞', title: 'Локальный веб-интерфейс', desc: 'Без подписки и ежемесячных платежей', bg: 'bg-emerald-500' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border rounded-2xl p-4 flex items-start gap-3.5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl ${item.bg} text-white font-black text-sm flex items-center justify-center shrink-0`}
                    >
                      {item.num}
                    </div>
                    <div>
                      <div className="font-bold">{item.title}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Карточка расчёта */}
            <div className="lg:col-span-5">
              <div
                className="rounded-[2rem] p-7 sm:p-9 border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <div
                  className="flex items-center justify-between pb-5 mb-5 border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <div
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Комплектация
                    </div>
                    <div className="text-xl font-black">Базовый «Старт»</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 text-xs font-extrabold">
                    В наличии
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  {ADDONS.map((addon) => (
                    <label
                      key={addon.id}
                      className="flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-input)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold">
                        <input
                          type="checkbox"
                          checked={selected[addon.id]}
                          onChange={() => toggleAddon(addon.id)}
                          className="accent-[#FF6329] w-4 h-4 rounded"
                        />
                        {addon.label}
                      </span>
                      <span
                        className="text-xs font-extrabold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        +{addon.price.toLocaleString('ru-RU')} ₽
                      </span>
                    </label>
                  ))}
                </div>

                <div className="mb-6">
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Итоговая стоимость комплекта
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      {totalPrice.toLocaleString('ru-RU')} ₽
                    </span>
                    <span className="text-xs font-bold text-emerald-500">0 ₽/мес</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOrder}
                  className="kit-btn-primary w-full py-4 rounded-full text-base font-extrabold tracking-tight cursor-pointer"
                >
                  Заказать комплект с расчётом
                </button>
                <p
                  className="text-center text-xs mt-3 font-medium"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Инженер проверит совместимость с вашим котлом и воротами перед отправкой
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}