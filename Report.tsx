
import React from 'react';
import { ReportData } from '../types';

interface ReportProps {
  report: ReportData;
}

const ProfileChart: React.FC<{ scores: ReportData['profileScores'] }> = ({ scores }) => {
  const profiles = Object.entries(scores).sort(([, a], [, b]) => b - a);

  return (
    <div className="space-y-3">
      {profiles.map(([profile, score]) => (
        <div key={profile}>
          <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-slate-700">{profile}</span>
            <span className="text-sm font-medium text-cyan-700">{score}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div className="bg-cyan-600 h-2.5 rounded-full" style={{ width: `${score}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Report: React.FC<ReportProps> = ({ report }) => {
  if (!report) {
    return null;
  }
  
  const { profileScores, dominantProfile, strengths, weaknesses, developmentTips, recommendedSegments } = report;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Profile Summary */}
      <div className="p-6 bg-white rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Seu Perfil Dominante: <span className="text-cyan-600">{dominantProfile}</span></h3>
        <ProfileChart scores={profileScores} />
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded-xl shadow-lg">
          <h4 className="text-xl font-bold text-slate-800 mb-3">Pontos Fortes 💪</h4>
          <ul className="list-disc list-inside space-y-2 text-slate-600">
            {strengths.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-lg">
          <h4 className="text-xl font-bold text-slate-800 mb-3">Pontos a Desenvolver ✍️</h4>
          <ul className="list-disc list-inside space-y-2 text-slate-600">
            {weaknesses.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
      </div>

      {/* Development Tips */}
       <div className="p-6 bg-white rounded-xl shadow-lg">
        <h4 className="text-xl font-bold text-slate-800 mb-3">Dicas de Desenvolvimento 🚀</h4>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          {developmentTips.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </div>

      {/* Recommended Segments */}
      <div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">Segmentos Recomendados para Você</h3>
        <div className="space-y-4">
          {recommendedSegments.map((segment, index) => (
            <div key={index} className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-cyan-500">
              <div className="flex justify-between items-start">
                <h4 className="text-xl font-bold text-slate-800">{segment.name}</h4>
                <span className="text-sm font-bold bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full">
                  Compatibilidade: {segment.compatibility}%
                </span>
              </div>
              <p className="mt-2 text-slate-600">{segment.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Report;
