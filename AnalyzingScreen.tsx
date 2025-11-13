
import React, { useState, useEffect } from 'react';
import Loader from './Loader';
import { LOADING_MESSAGES } from '../constants';

const AnalyzingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % LOADING_MESSAGES.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center max-w-2xl mx-auto mt-10 p-8">
      <Loader />
      <h2 className="text-2xl font-bold text-slate-800 mt-6 mb-2">Processando sua análise...</h2>
      <p className="text-slate-600 text-lg transition-opacity duration-500">
        {LOADING_MESSAGES[messageIndex]}
      </p>
    </div>
  );
};

export default AnalyzingScreen;
