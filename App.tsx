
import React, { useState, useCallback } from 'react';
import { AppState, OnboardingData, UserAnswer, ReportData, LeadData } from './types';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';
import Onboarding from './components/Onboarding';
import BehavioralTest from './components/BehavioralTest';
import AnalyzingScreen from './components/AnalyzingScreen';
import CompletionScreen from './components/CompletionScreen';
import { analyzeBehavioralProfile } from './services/geminiService';

// IMPORTANTE: Substitua esta URL pela URL do seu webhook do n8n.io ou outro serviço.
const WEBHOOK_URL = 'https://SUA-URL-DO-WEBHOOK-VEM-AQUI';


const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LEAD_CAPTURE);
  const [leadData, setLeadData] = useState<LeadData | null>(null);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLeadCaptureComplete = (data: LeadData) => {
    setLeadData(data);
    setAppState(AppState.ONBOARDING);
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    setOnboardingData(data);
    setAppState(AppState.TESTING);
  };
  
  const handleTestComplete = useCallback(async (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setAppState(AppState.ANALYZING);
    setError(null);
    try {
      const data = await analyzeBehavioralProfile(answers);
      setReportData(data);
      
      const payload = { 
        lead: leadData, 
        onboarding: onboardingData, 
        // answers, // Descomente se quiser enviar as respostas brutas também
        report: data 
      };

      console.log("Enviando dados para o webhook:", payload);

      // Envia os dados para o serviço de automação
      if (WEBHOOK_URL === 'https://SUA-URL-DO-WEBHOOK-VEM-AQUI') {
        console.warn("Webhook URL não configurada. Dados não serão enviados.");
      } else {
        fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }).catch(webhookError => {
          // O erro do webhook não deve impedir o usuário de continuar.
          // Apenas registramos no console.
          console.error("Erro ao enviar dados para o webhook:", webhookError);
        });
      }

      setAppState(AppState.COMPLETION);

    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Ocorreu um erro desconhecido.");
      }
      setAppState(AppState.TESTING); // Go back to test to allow retry
    }
  }, [leadData, onboardingData]);

  const handleRestart = () => {
    setAppState(AppState.LEAD_CAPTURE);
    setLeadData(null);
    setOnboardingData(null);
    setUserAnswers([]);
    setReportData(null);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.LEAD_CAPTURE:
        return <WelcomeScreen onComplete={handleLeadCaptureComplete} />;
      case AppState.ONBOARDING:
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case AppState.TESTING:
        return <BehavioralTest onComplete={handleTestComplete} error={error} />;
      case AppState.ANALYZING:
        return <AnalyzingScreen />;
      case AppState.COMPLETION:
        // FIX: Pass reportData to CompletionScreen to display the results.
        return <CompletionScreen reportData={reportData} onRestart={handleRestart} />;
      default:
        return <WelcomeScreen onComplete={handleLeadCaptureComplete} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
