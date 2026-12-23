import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Features from './components/Features';
import Advantages from './components/Advantages';
import DemoPanel from './components/DemoPanel';
import BudgetCalculator from './components/BudgetCalculator';
import Faq from './components/Faq';
import Team from './components/Team';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('smart-dacha-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [modalState, setModalState] = useState({
    isOpen: false,
    configText: 'Стартовый комплект «Умная Дача»',
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smart-dacha-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openModal = (configText) => {
    setModalState({
      isOpen: true,
      configText: configText || 'Стартовый комплект «Умная Дача»',
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenModal={openModal}
      />

      <main className="flex-1">
        <Hero onOpenModal={openModal} />
        <Benefits />
        <Features />
        <Advantages />
        <DemoPanel />
        <BudgetCalculator onOpenModal={openModal} />
        <Faq />
        <Team onOpenModal={openModal} />
      </main>

      <Footer />

      <OrderModal
        isOpen={modalState.isOpen}
        configText={modalState.configText}
        onClose={closeModal}
      />
    </div>
  );
}