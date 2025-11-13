
import React from 'react';

const SparkleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.846.813l2.846-.813a.75.75 0 01.544.721v2.846l-.813 2.846a3.75 3.75 0 00.813 2.846l2.846.813a.75.75 0 01-.721.544l-2.846.813a3.75 3.75 0 00-2.846.813l-.813 2.846a.75.75 0 01-.544.721h-2.846l-.813-2.846a3.75 3.75 0 00-2.846-.813l-2.846.813a.75.75 0 01-.544-.721v-2.846l.813-2.846a3.75 3.75 0 00-.813-2.846L2.456 8.544a.75.75 0 01.721-.544l2.846-.813a3.75 3.75 0 002.846-.813l.813-2.846A.75.75 0 019 4.5zM12 18a6 6 0 100-12 6 6 0 000 12z" clipRule="evenodd" />
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <SparkleIcon className="h-8 w-8 text-cyan-500 mr-3" />
        <h1 className="text-2xl font-bold text-slate-800">
          Meu Perfil <span className="text-cyan-600">Franqueado</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
