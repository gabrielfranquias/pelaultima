
import React, { useState, useEffect, useCallback } from 'react';
import { Question, UserAnswer } from '../types';
import { generateTestQuestions } from '../services/geminiService';
import Loader from './Loader';

interface BehavioralTestProps {
  onComplete: (answers: UserAnswer[]) => void;
  error?: string | null;
}

const GAMIFICATION_MESSAGES = [
  'Decifrando seu perfil. Pronto?',
  'Boa! Cada clique nos aproxima do seu perfil ideal.',
  'Seu lado empreendedor está aparecendo...',
  'Insight poderoso! Vamos para a próxima.',
  'Metade do caminho! A clareza está próxima.',
  'Os padrões estão se formando. Fascinante.',
  'Estamos quase no final. A revelação está chegando.',
  'A última peça do quebra-cabeça.',
];

const BehavioralTest: React.FC<BehavioralTestProps> = ({ onComplete, error: propError }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(propError || null);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedQuestions = await generateTestQuestions();
      setQuestions(fetchedQuestions);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Ocorreu um erro desconhecido ao carregar as perguntas.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswer = (answer: string) => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;

    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      answer,
    };
    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <Loader />
        <p className="mt-4 text-slate-600">Preparando seu teste...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center max-w-lg mx-auto p-8 bg-white rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-red-600 mb-4">Ocorreu um erro</h3>
        <p className="text-slate-600 mb-6">{error}</p>
        <button
          onClick={fetchQuestions}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-6 rounded-lg"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="text-center text-slate-600">Nenhuma pergunta encontrada.</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  if (!currentQuestion) {
     return <div className="text-center text-slate-600">Erro ao carregar a pergunta atual.</div>;
  }
  
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const gamificationMessage = GAMIFICATION_MESSAGES[Math.floor(currentQuestionIndex / (questions.length / GAMIFICATION_MESSAGES.length))] || GAMIFICATION_MESSAGES[GAMIFICATION_MESSAGES.length - 1];

  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-8 bg-white rounded-xl shadow-lg">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-cyan-600">Pergunta {currentQuestionIndex + 1} de {questions.length}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
      <div key={currentQuestionIndex} className="animate-fade-in">
        <p className="text-center text-slate-500 mb-4 text-sm">{gamificationMessage}</p>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-6 min-h-[6rem] flex items-center text-center justify-center">{currentQuestion.text}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options && currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="w-full text-left p-4 rounded-lg border border-slate-300 bg-white hover:bg-cyan-50 hover:border-cyan-500 transition-all duration-200 text-slate-700 active:scale-95 transform hover:-translate-y-1"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BehavioralTest;
