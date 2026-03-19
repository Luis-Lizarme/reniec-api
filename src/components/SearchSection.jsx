import { MagnifyingGlassIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function SearchSection({ onSearch, isLoading }) {
  const [dni, setDni] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dni.trim()) {
      onSearch(dni);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-4">
        Consulta Nacional de Identidad
      </h1>
      <p className="text-lg text-gray-500 max-w-2xl mb-10">
        Acceda de manera segura a los registros institucionales del RENIEC para la validación de datos ciudadanos.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl relative flex items-center shadow-lg rounded-lg bg-white overflow-hidden border border-gray-100 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
        <div className="pl-4 text-gray-400">
          <MagnifyingGlassIcon className="h-6 w-6" />
        </div>
        <input
          type="text"
          value={dni}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, '');
            if (val.length <= 8) setDni(val);
          }}
          placeholder="Ingresa el número de DNI"
          className="w-full px-4 py-4 text-gray-700 placeholder-gray-400 focus:outline-none text-lg"
          maxLength={8}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || dni.length !== 8}
          className="bg-[#0b4a99] hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-md mr-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed my-2"
        >
          {isLoading ? 'Buscando...' : 'Consultar'}
        </button>
      </form>

      <div className="flex items-center gap-8 mt-6 text-xs font-semibold text-gray-400 tracking-wider uppercase">
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className="h-4 w-4" />
          <span>Acceso Seguro</span>
        </div>
        <div className="flex items-center gap-2">
          <BoltIcon className="h-4 w-4" />
          <span>Datos en Tiempo Real</span>
        </div>
      </div>
    </div>
  );
}
