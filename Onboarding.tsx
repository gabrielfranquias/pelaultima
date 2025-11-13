
import React, { useState } from 'react';
import { OnboardingData } from '../types';

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [capital, setCapital] = useState(50000);
  const [dedication, setDedication] = useState('Parcial');
  const [experience, setExperience] = useState('Nenhuma');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({ capital, dedication, experience });
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Vamos começar!</h2>
      <p className="text-slate-500 mb-6">Responda algumas perguntas para contextualizar suas recomendações.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="capital" className="block text-sm font-medium text-slate-700">
            Capital disponível para investimento: <span className="font-bold text-cyan-600">R$ {capital.toLocaleString('pt-BR')}</span>
          </label>
          <input
            id="capital"
            type="range"
            min="10000"
            max="500000"
            step="10000"
            value={capital}
            onChange={(e) => setCapital(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600 mt-2"
          />
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-700">Tempo de dedicação ao negócio</span>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['Parcial', 'Integral'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDedication(option)}
                className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-colors ${
                  dedication === option ? 'bg-cyan-600 text-white border-cyan-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-700">Experiência prévia com gestão</span>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {['Nenhuma', 'Pouca', 'Muita'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setExperience(option)}
                className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-colors ${
                  experience === option ? 'bg-cyan-600 text-white border-cyan-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-transform transform hover:scale-105"
        >
          Iniciar Teste Comportamental
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
