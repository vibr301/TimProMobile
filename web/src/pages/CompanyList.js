import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReportButton from '../Components/Reports/ReportButton';

const apiBase = (process.env.REACT_APP_HOST || 'http://localhost:3000').replace(/\/+$/, '');

export default function CompanyList() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [sectorFilter, setSectorFilter] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setErr('');
      const endpoints = [
        `${apiBase}/advertisement/all`,
        `${apiBase}/advertisement`,
        `${apiBase}/advertisement/list`
      ];
      let data = null, lastError = null;
      for (const url of endpoints) {
        try {
          const res = await axios.get(url);
          data = Array.isArray(res.data) ? res.data : (Array.isArray(res.data?.items) ? res.data.items : null);
          if (data) break;
        } catch (e) {
          lastError = e;
        }
      }
      if (!data) {
        setErr('Impossible de charger les annonces.');
      } else {
        setAds(data);
      }
      setLoading(false);
    };
    load();
  }, []);

  const filtred = ads.filter(ad =>
    (!search || `${ad.title ?? ''} ${ad.description ?? ''}`.toLowerCase().includes(search.toLowerCase())) &&
    (!cityFilter || (ad.city ?? '').toLowerCase().includes(cityFilter.toLowerCase())) &&
    (!sectorFilter || (ad.sector ?? '').toLowerCase().includes(sectorFilter.toLowerCase()))
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Toutes les annonces</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input
          type="text"
          placeholder="Recherche (titre, description)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded w-full"
        />
        <input
          type="text"
          placeholder="Ville"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="p-2 border rounded w-full"
        />
        <input
          type="text"
          placeholder="Secteur"
          value={sectorFilter}
          onChange={(e) => setSectorFilter(e.target.value)}
          className="p-2 border rounded w-full"
        />
      </div>

      {loading && <p>Chargement...</p>}
      {err && <p className="text-red-600">{err}</p>}

      {!loading && !err && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtred.map((ad) => (
            <div key={ad.id} className="bg-white p-4 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold">{ad.title}</h2>
              <p className="text-gray-600">{ad.description}</p>
              <p className="text-sm text-gray-500">
                {(ad.sector || 'Secteur N/C')} - {(ad.city || 'Ville N/C')}
              </p>
              <p>Date : {ad.startingDate || 'N/C'} → {ad.endingDate || 'N/C'}</p>
              <p>Contrat : {ad.contractType || 'N/C'}</p>
              <div className="mt-3">
                <ReportButton postId={ad.id} />
              </div>
            </div>
          ))}
          {filtred.length === 0 && (
            <p className="text-center col-span-full text-gray-600">Aucune annonce trouvée.</p>
          )}
        </div>
      )}
    </div>
  );
}

