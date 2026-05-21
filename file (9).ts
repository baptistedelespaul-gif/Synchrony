import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Map = dynamic(() => import('../components/MapView'), { ssr: false });

export default function Home() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetch('[localhost](http://localhost:4000/companies)')
      .then((res) => res.json())
      .then(setCompanies);
  }, []);

  return (
    <div className="flex h-screen">
      <div className="w-1/4 bg-gray-900 text-white p-4 overflow-auto">
        <h1 className="text-lg font-bold mb-3">Connected Companies</h1>
        {companies.map((c) => (
          <div key={c.id} className="text-sm py-1 border-b border-gray-700">
            {c.name} — {c.type}
          </div>
        ))}
      </div>
      <div className="flex-1">
        <Map companies={companies} />
      </div>
    </div>
  );
}
