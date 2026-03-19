import { FingerPrintIcon } from '@heroicons/react/24/outline';

export default function ResultCard({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 max-w-4xl mx-auto mt-8 relative overflow-hidden transition-all duration-500 ease-out transform translate-y-0 opacity-100">
      
      {/* Background Icon */}
      <FingerPrintIcon className="absolute -right-10 -top-10 h-64 w-64 text-gray-50 opacity-50 rotate-12 pointer-events-none" />

      <div className="flex flex-col md:flex-row gap-8 relative z-10">
        {/* Photo Section */}
        <div className="flex-shrink-0 flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="h-48 w-40 rounded-lg overflow-hidden shadow-md border-2 border-white ring-1 ring-gray-200 bg-gray-100">
              <img 
                src={data.foto} 
                alt="Foto Ciudadano" 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-[#0b4a99] p-1.5 rounded-lg text-white shadow-sm">
              <FingerPrintIcon className="h-5 w-5" />
            </div>
          </div>
          
          <div className="flex flex-col items-center">
            <span className={`px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${data.estado === 'ACTIVO' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>
              {data.estado}
            </span>
            <span className="text-xs text-gray-400 mt-2 font-mono tracking-wider">
              ID: {data.dni}-{data.codVerifica}
            </span>
          </div>
        </div>

        {/* Info Section */}
        <div className="flex-grow space-y-6 pt-2">
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Nombres y Apellidos
            </h3>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
              {data.nombres}<br />
              <span className="text-gray-800">{data.apellidos}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                DNI
              </h3>
              <p className="text-lg font-medium text-gray-900 font-mono tracking-wide">
                {data.dni}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Dígito de Verificación
              </h3>
              <p className="text-lg font-medium text-gray-900 font-mono">
                {data.codVerifica}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
