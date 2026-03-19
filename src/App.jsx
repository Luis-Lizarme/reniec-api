import { useState } from 'react';
import Layout from './components/Layout';
import SearchSection from './components/SearchSection';
import ResultCard from './components/ResultCard';
import { searchDni } from './services/api';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (dni) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await searchDni(dni);
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message || 'Ocurrió un error inesperado al consultar el DNI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <SearchSection onSearch={handleSearch} isLoading={loading} />

      {error && (
        <div className="max-w-md mx-auto mt-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-fade-in">
          <ExclamationCircleIcon className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {result && <ResultCard data={result} />}
    </Layout>
  );
}

export default App;
