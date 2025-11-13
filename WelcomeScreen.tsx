
import React, { useState } from 'react';
import { LeadData } from '../types';

interface WelcomeScreenProps {
  onComplete: (data: LeadData) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  const isFormValid = name.trim() !== '' && email.includes('@') && phone.trim().length > 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onComplete({ name, email, phone });
    }
  };

  return (
    <div className="text-center max-w-lg mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-slate-800 mb-4">Descubra a Franquia Ideal para Você</h2>
      <p className="text-slate-600 mb-8">
        Comece sua jornada preenchendo seus dados. Nossa análise de perfil ajudará você a tomar a decisão mais assertiva.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Nome Completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>
        <div>
          <input
            type="tel"
            placeholder="Telefone (com DDD)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-10 rounded-lg shadow-md transition-all transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:scale-100"
        >
          Começar Análise
        </button>
      </form>
    </div>
  );
};

export default WelcomeScreen;
