
import React from 'react';
import { ReportData } from '../types';
import Report from './Report';

interface CompletionScreenProps {
  reportData: ReportData | null;
  onRestart: () => void;
}

const CompletionScreen: React.FC<CompletionScreenProps> = ({ reportData, onRestart }) => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 sm:p-8">
       <div className="text-center mb-8">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Análise Concluída!</h2>
        <p className="text-slate-600 text-lg">
            Aqui está o seu relatório de perfil de franqueado.
        </p>
      </div>
      
      {reportData ? <Report report={reportData} /> : (
         <div className="text-center p-8 bg-white rounded-xl shadow-lg">
            <p className="text-slate-600">Não foi possível carregar os dados do relatório.</p>
         </div>
      )}

      <div className="text-center mt-12">
        <p className="text-slate-600 mb-4">
            Gostou da análise? Nossa equipe entrará em contato em breve para discutir os próximos passos.
        </p>
        <button
          onClick={onRestart}
          className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-10 rounded-lg shadow-md transition-transform transform hover:scale-105"
        >
          Fazer Novo Teste
        </button>
      </div>
    </div>
  );
};

export default CompletionScreen;
