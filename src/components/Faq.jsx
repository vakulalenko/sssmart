import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_LIST } from '../data/landingData';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="pb-20 sm:pb-24 pt-4 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-section-alt)' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#FF6329] mb-3">
            Ответы на частые вопросы
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Как всё устроено на практике
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-[1.75rem] p-6 sm:p-7 border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-lg sm:text-xl font-extrabold">{item.question}</span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--text-primary)',
                      color: 'var(--bg-page)',
                    }}
                  >
                    <Plus className="w-5 h-5" />
                  </span>
                </button>

                {isOpen && (
                  <p
                    className="pt-4 text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}