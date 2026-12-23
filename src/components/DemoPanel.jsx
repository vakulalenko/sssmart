import React, { useState } from 'react';
import { Thermometer, Droplets, Lock, Sun } from 'lucide-react';

const DEVICES_CONFIG = [
  {
    key: 'heaters',
    category: 'house',
    zoneLabel: 'Дом • Отопление',
    name: 'Конвекторы',
    icon: Thermometer,
    iconBg: 'bg-[#FF6329]/15 text-[#FF6329]',
    activeText: 'Активно • Цель +23°C',
    activeColor: 'text-[#FF6329]',
    inactiveText: 'Антизамерзание • +7°C',
    power: 1.1,
  },
  {
    key: 'irrigation',
    category: 'garden',
    zoneLabel: 'Участок • 4 контура',
    name: 'Автополив',
    icon: Droplets,
    iconBg: 'bg-emerald-500/15 text-emerald-500',
    activeText: 'Полив идёт • Давление 2.4 бар',
    activeColor: 'text-emerald-500',
    inactiveText: 'Ожидание • По расписанию',
    power: 0.45,
  },
  {
    key: 'gates',
    category: 'perimeter',
    zoneLabel: 'Периметр • Привод 24V',
    name: 'Откатные ворота',
    icon: Lock,
    iconBg: 'bg-sky-500/15 text-sky-500',
    activeText: 'Открыты • Ожидание проезда',
    activeColor: 'text-sky-500',
    inactiveText: 'Закрыто • Геркон OK',
    power: 0.2,
  },
  {
    key: 'lights',
    category: 'perimeter',
    zoneLabel: 'Периметр • Дорожки',
    name: 'Уличный свет',
    icon: Sun,
    iconBg: 'bg-[#FFC002]/15 text-[#FF6329]',
    activeText: 'Включено • Астротаймер',
    activeColor: 'text-[#FF6329]',
    inactiveText: 'Выключено • Датчик движения',
    power: 0.15,
  },
];

const SCENES = [
  {
    id: 'away',
    title: 'Я уехал',
    desc: 'Эконом +10°C, свет выкл, охрана',
    state: { heaters: false, irrigation: false, gates: false, lights: false },
  },
  {
    id: 'arriving',
    title: 'Еду на дачу',
    desc: 'Прогрев +23°C, бойлер и въезд',
    state: { heaters: true, irrigation: false, gates: false, lights: true },
  },
  {
    id: 'night',
    title: 'Ночной режим',
    desc: 'Автополив в 05:00, периметр',
    state: { heaters: true, irrigation: true, gates: false, lights: true },
  },
];

export default function DemoPanel() {
  const [devices, setDevices] = useState({
    heaters: true,
    irrigation: false,
    gates: false,
    lights: true,
  });
  const [activeScene, setActiveScene] = useState('arriving');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [logText, setLogText] = useState(
    '[20:27:04] Сценарий «Еду на дачу» выполнен локально за 14 мс'
  );

  const writeLog = (msg) => {
    const time = new Date().toTimeString().split(' ')[0];
    const ms = Math.floor(Math.random() * 7) + 12;
    setLogText(`[${time}] ${msg} (${ms} мс локально)`);
  };

  const handleToggleDevice = (dev) => {
    const nextVal = !devices[dev.key];
    setDevices((prev) => ({ ...prev, [dev.key]: nextVal }));
    setActiveScene('');
    writeLog(`${dev.name}: ${nextVal ? 'ВКЛ' : 'ВЫКЛ'}`);
  };

  const handleApplyScene = (scene) => {
    setDevices(scene.state);
    setActiveScene(scene.id);
    writeLog(`Активирован сценарий «${scene.title}»`);
  };

  const totalPower = DEVICES_CONFIG.reduce(
    (sum, d) => (devices[d.key] ? sum + d.power : sum),
    0.15
  ).toFixed(1);

  const visibleDevices = DEVICES_CONFIG.filter(
    (d) => zoneFilter === 'all' || d.category === zoneFilter
  );

  return (
    <section
      id="demo"
      className="py-20 sm:py-28 lg:py-32 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#FF6329] mb-3">
              Живой интерфейс контроллера
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08]">
              Попробуйте пульт <span className="text-[#FF6329]">Умной Дачи</span> в действии
            </h2>
          </div>
          <p className="text-base sm:text-lg max-w-md" style={{ color: 'var(--text-secondary)' }}>
            Переключайте зоны участка, запускайте сценарии и проверяйте, как система реагирует локально за миллисекунды.
          </p>
        </div>

        <div
          className="border rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 lg:p-10"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          {/* Статус-бар */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <span className="text-sm sm:text-base font-bold">
                Offline Edge: Работает локально
              </span>
              <span
                className="hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded-lg"
                style={{ backgroundColor: 'var(--pill-bg)', color: 'var(--text-muted)' }}
              >
                IP 192.168.1.50
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs sm:text-sm font-semibold">
              <div
                className="px-3.5 py-2 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}
              >
                <span style={{ color: 'var(--text-muted)' }}>Дом: </span>
                <span className="font-extrabold">
                  {devices.heaters ? '+22.5°C' : '+11.0°C'}
                </span>
              </div>
              <div
                className="px-3.5 py-2 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}
              >
                <span style={{ color: 'var(--text-muted)' }}>Почва: </span>
                <span className="text-emerald-500 font-extrabold">
                  {devices.irrigation ? '74% (Полив)' : '62%'}
                </span>
              </div>
              <div
                className="px-3.5 py-2 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-subtle)' }}
              >
                <span style={{ color: 'var(--text-muted)' }}>Нагрузка: </span>
                <span className="text-[#FF6329] font-extrabold">{totalPower} кВт</span>
              </div>
            </div>
          </div>

          {/* Готовые сценарии */}
          <div className="mb-8">
            <div
              className="text-xs font-extrabold uppercase tracking-wider mb-3"
              style={{ color: 'var(--text-muted)' }}
            >
              Готовые сценарии в одно нажатие
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SCENES.map((scene) => {
                const isSelected = activeScene === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleApplyScene(scene)}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all text-left cursor-pointer ${
                      isSelected ? 'border-[#FF6329]' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      borderColor: isSelected ? '#FF6329' : 'var(--border-subtle)',
                    }}
                  >
                    <div>
                      <div className="font-extrabold text-sm sm:text-base">{scene.title}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {scene.desc}
                      </div>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold ${
                        isSelected ? 'bg-[#FF6329] text-white' : ''
                      }`}
                      style={
                        !isSelected
                          ? { backgroundColor: 'var(--pill-bg)', color: 'var(--text-secondary)' }
                          : undefined
                      }
                    >
                      {isSelected ? '✓' : '→'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Фильтр по зонам */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
            {[
              { id: 'all', label: 'Все зоны (4)' },
              { id: 'house', label: 'Дом' },
              { id: 'garden', label: 'Участок и теплица' },
              { id: 'perimeter', label: 'Периметр и ворота' },
            ].map((tab) => {
              const active = zoneFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setZoneFilter(tab.id)}
                  className="px-5 py-2.5 rounded-full text-sm font-bold border transition-all shrink-0 cursor-pointer"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--text-primary)',
                          color: 'var(--bg-page)',
                          borderColor: 'var(--text-primary)',
                        }
                      : {
                          backgroundColor: 'var(--bg-input)',
                          color: 'var(--text-secondary)',
                          borderColor: 'var(--border-subtle)',
                        }
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Карточки устройств */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleDevices.map((dev) => {
              const Icon = dev.icon;
              const isOn = devices[dev.key];
              return (
                <div
                  key={dev.key}
                  onClick={() => handleToggleDevice(dev)}
                  className="border rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer select-none"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: isOn ? '#FF6329' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${dev.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div
                      className="w-12 h-7 rounded-full p-1 flex items-center transition-colors"
                      style={{ backgroundColor: isOn ? '#FF6329' : 'var(--toggle-off)' }}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white transition-transform duration-200 ${
                          isOn ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </div>
                  </div>
                  <div>
                    <div
                      className="text-xs font-semibold mb-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {dev.zoneLabel}
                    </div>
                    <div className="font-extrabold text-lg">{dev.name}</div>
                    <div
                      className={`text-xs font-bold mt-1 ${isOn ? dev.activeColor : ''}`}
                      style={!isOn ? { color: 'var(--text-muted)' } : undefined}
                    >
                      {isOn ? dev.activeText : dev.inactiveText}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Лог контроллера */}
          <div
            className="mt-6 rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
            style={{
              backgroundColor: 'var(--bg-input)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div style={{ color: 'var(--text-muted)' }}>Журнал Edge-контроллера:</div>
            <div className="text-emerald-500 truncate">{logText}</div>
          </div>
        </div>
      </div>
    </section>
  );
}