import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function TestSupabase() {
  const [result, setResult] = useState<{ data: any; error: any } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function run() {
      try {
        const { data, error } = await supabase
          .from('wineries')
          .select('*')
          .limit(1);

        console.log('data:', data);
        console.log('error:', error);
        setResult({ data, error });
      } catch (err) {
        console.error('Test error:', err);
        setResult({ data: null, error: err });
      } finally {
        setLoading(false);
      }
    }
    run();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <p className="text-xl font-light text-gray-400">Testing Supabase connection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-sm border border-gray-100/50 p-12">
        <h1 className="text-4xl font-light text-gray-900 mb-8 tracking-tight text-center">Connection Test</h1>
        
        <div className="space-y-8">
          <div>
            <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">Result</h2>
            {result?.error ? (
              <div className="p-6 bg-red-50/50 border border-red-100 rounded-2xl backdrop-blur-sm">
                <p className="text-red-800 font-medium mb-3">Error</p>
                <pre className="text-sm text-red-700 mt-2 overflow-auto font-mono text-xs">
                  {JSON.stringify(result.error, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="p-6 bg-green-50/50 border border-green-100 rounded-2xl backdrop-blur-sm">
                <p className="text-green-800 font-medium text-lg mb-2">✅ Connection Successful</p>
                <p className="text-sm text-green-700 font-light">
                  Data retrieved: {result?.data?.length || 0} row(s)
                </p>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">Data</h2>
            <pre className="p-6 bg-gray-50/50 border border-gray-100 rounded-2xl text-xs overflow-auto max-h-64 font-mono text-gray-700">
              {JSON.stringify(result?.data, null, 2)}
            </pre>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500 font-light">
              Check the browser console (F12) for detailed logs.
            </p>
            <p className="text-sm text-gray-400 font-light mt-2">
              If you see <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">data: []</code> and <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">error: null</code>, your API connection is working.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

