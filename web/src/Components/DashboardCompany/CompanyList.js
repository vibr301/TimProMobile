import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import SidebarCompany from "./SidebarCompany";
import NavbarCompany from '../DashboardCompany/NavbarCompany';
import { MapSection } from './CompanyDashboard';

const resolvedDefaultHost = (() => {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const origin = window.location.origin;
    if (/:(3000)(\/|$)/.test(origin)) return origin.replace(':3000', ':5000');
    return origin;
  }
  return 'http://localhost:5000';
})();
const apiBase = (process.env.REACT_APP_HOST || resolvedDefaultHost).replace(/\/+$/, '');

export default function CompanyList() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  // contrôler l'affichage des suggestions de villes sous le champ "Ville"
  const [citySuggestionsVisible, setCitySuggestionsVisible] = useState(false);
  // index de la suggestion surlignée pour navigation clavier
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  // suggestions distantes (Nominatim) et état de chargement
  const [remoteCitySuggestions, setRemoteCitySuggestions] = useState([]);
  const [loadingCitySuggestions, setLoadingCitySuggestions] = useState(false);
  // suggestions pour le secteur
  const [sectorFilter, setSectorFilter] = useState('');
  const [sectorSuggestionsVisible, setSectorSuggestionsVisible] = useState(false);
  const [highlightedSectorIndex, setHighlightedSectorIndex] = useState(-1);
  const [selectedAd, setSelectedAd] = useState(null);
  const [messageContent, setMessageContent] = useState('');
  const [sendStatus, setSendStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [messageFile1, setMessageFile1] = useState(null);
  const [messageFile2, setMessageFile2] = useState(null);
  const fileInput1Ref = useRef(null);
  const fileInput2Ref = useRef(null);
  const storedUser = JSON.parse(localStorage.getItem('user'));
  const token = storedUser?.token;
  const currentUserId = storedUser?.user?.id;

  useEffect(() => {
    const fetchAds = async () => {
      setLoading(true);
      setErr('');
      const endpoints = [
        `${apiBase}/advertisement/all`,
        `${apiBase}/advertisement`,
        `${apiBase}/advertisement/list`
      ];
      let data = null;
      for (const url of endpoints) {
        try {
          const res = await axios.get(url);
          data = Array.isArray(res.data)
            ? res.data
            : (Array.isArray(res.data?.items) ? res.data.items : null);
          if (data) break;
        } catch {
        }
      }
      if (!data) {
        setErr('Impossible de charger les annonces.');
        setAds([]);
      } else {
        setAds(data);
      }
      setLoading(false);
    };
    fetchAds();
  }, []);

  // Normalisation et recherche multi-champs pour retrouver les annonces créées
  const normalize = (v) => (v ?? '').toString().toLowerCase();
  const term = (search || '').trim().toLowerCase();

  // liste unique des villes (utilisée pour suggestions/autocomplete)
  const uniqueCities = Array.from(
    new Set(
      (Array.isArray(ads) ? ads : [])
        .map(a => (a.city || a.ville || '').toString().trim())
        .filter(Boolean)
    )
  ).sort((a,b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));

  // nombre d'annonces par ville (clé normalisée en lower-case)
  const cityCounts = React.useMemo(() => {
    const m = Object.create(null);
    for (const a of (Array.isArray(ads) ? ads : [])) {
      const name = ((a.city || a.ville) || '').toString().trim();
      if (!name) continue;
      const k = name.toLowerCase();
      m[k] = (m[k] || 0) + 1;
    }
    return m;
  }, [ads]);

  // liste unique des secteurs (utilisée pour suggestions secteurs)
  const uniqueSectors = React.useMemo(() => {
    return Array.from(new Set(
      (Array.isArray(ads) ? ads : [])
        .map(a => (a.sector || a.secteur || '').toString().trim())
        .filter(Boolean)
    )).sort((a,b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));
  }, [ads]);

  // nombre d'annonces par secteur
  const sectorCounts = React.useMemo(() => {
    const m = Object.create(null);
    for (const a of (Array.isArray(ads) ? ads : [])) {
      const s = ((a.sector || a.secteur) || '').toString().trim();
      if (!s) continue;
      const k = s.toLowerCase();
      m[k] = (m[k] || 0) + 1;
    }
    return m;
  }, [ads]);

  // suggestions filtrées pour secteurs (priorité startsWith puis includes)
  const filteredSectorSuggestions = React.useMemo(() => {
    const q = (sectorFilter || '').trim().toLowerCase();
    if (!q) return uniqueSectors.slice(0, 8);
    const starts = [], contains = [];
    for (const s of uniqueSectors) {
      const lc = s.toLowerCase();
      if (lc.startsWith(q)) {
        if (starts.length < 8) starts.push(s);
      } else if (lc.includes(q)) {
        if (contains.length < 8) contains.push(s);
      }
      if (starts.length + contains.length >= 8) break;
    }
    return starts.concat(contains).slice(0, 8);
  }, [uniqueSectors, sectorFilter]);

  // réinitialiser index secteur lorsque la liste change
  React.useEffect(() => {
    setHighlightedSectorIndex(filteredSectorSuggestions.length > 0 ? 0 : -1);
  }, [filteredSectorSuggestions.length]);

  // suggestions filtrées selon cityFilter (afficher au plus 8)
  const filteredCitySuggestions = (cityFilter || '').trim()
    ? uniqueCities.filter(c => c.toLowerCase().includes(cityFilter.trim().toLowerCase())).slice(0, 8)
    : [];

  // Debounce + fallback Nominatim pour proposer des villes en ligne si nécessaire
  React.useEffect(() => {
    const q = (cityFilter || '').trim();
    if (!q || q.length < 2) {
      setRemoteCitySuggestions([]);
      setLoadingCitySuggestions(false);
      return;
    }
    setLoadingCitySuggestions(true);
    const t = setTimeout(async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=6&addressdetails=1&accept-language=fr`;
        const r = await fetch(url, { headers: { 'Accept-Language': 'fr' } });
        const j = await r.json();
        const cities = Array.isArray(j) ? j.map(it => (it.display_name || '').split(',')[0].trim()).filter(Boolean) : [];
        // uniq
        const uniq = [];
        for (const c of cities) {
          if (!uniq.some(u => u.toLowerCase() === c.toLowerCase())) uniq.push(c);
        }
        setRemoteCitySuggestions(uniq);
      } catch (e) {
        setRemoteCitySuggestions([]);
      } finally {
        setLoadingCitySuggestions(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [cityFilter]);

  // combiner suggestions locales + distantes sans doublons (max 8)
  const combinedCitySuggestions = (() => {
    const seen = new Set();
    const out = [];
    for (const c of filteredCitySuggestions) { const k = c.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(c); } }
    for (const c of remoteCitySuggestions) { const k = c.toLowerCase(); if (!seen.has(k) && out.length < 8) { seen.add(k); out.push(c); } }
    return out;
  })();

  // réinitialiser l'index lorsque la liste change
  React.useEffect(() => {
    setHighlightedIndex(combinedCitySuggestions.length > 0 ? 0 : -1);
  }, [cityFilter, combinedCitySuggestions.length]);

  const filtered = ads.filter(ad => {
    if (!ad) return false;
    // filtres explicites (ville / secteur)
    if (cityFilter && !normalize(ad.city).includes(cityFilter.toLowerCase())) return false;
    if (sectorFilter && !normalize(ad.sector).includes(sectorFilter.toLowerCase())) return false;

    if (!term) return true;

    // construire une chaîne avec les champs pertinents
    const haystack = [
      ad.title, ad.description, ad.sector, ad.city, ad.reference, ad.contractType,
      ad.company?.name, ad.company?.nom, ad.company?.companyName
    ].map(normalize).join(' ');

    if (haystack.includes(term)) return true;

    // chercher dans les compétences (arrays)
    const skills = []
      .concat(ad.requiredSkills || [])
      .concat(ad.optionalSkills || [])
      .map(s => normalize(s));
    if (skills.some(s => s.includes(term))) return true;

    return false;
  });

  const MESSAGE_ENDPOINTS = [
    `${apiBase}/message/send`,
    `${apiBase}/messages/send`,
    `${apiBase}/message/create`,
    `${apiBase}/messages`,
    `${apiBase}/message`,
  ];

  const EMAIL_ENDPOINTS = [
    `${apiBase}/notification/email`,
    `${apiBase}/email/send`,
    `${apiBase}/notifications/email`,
  ];

  const sendEmailNotification = async (recipientId, content, meta = {}) => {
    if (!token) return;
    const payload = {
      toUserId: recipientId,
      subject: meta.subject || `Nouveau message${meta.adTitle ? ` — ${meta.adTitle}` : ''}`,
      body: content,
      meta
    };
    let sent = false;
    for (const url of EMAIL_ENDPOINTS) {
      try {
        const res = await axios.post(url, payload, { headers: { Authorization: `Bearer ${token}` } });
        if (res.status >= 200 && res.status < 300) { sent = true; break; }
      } catch (e) {
        // continuer sur 404 ou essayer le prochain endpoint ; arrêter sur 4xx/5xx non-404
        const st = e?.response?.status;
        if (st && st !== 404) break;
      }
    }
    if (!sent) console.warn('sendEmailNotification: impossible d’envoyer la notification e-mail (tous endpoints échoués)');
  };

  const handleSendMessage = async () => {
    if (!token) {
      setSendStatus({ type: 'error', text: "Vous devez être connecté pour envoyer un message." });
      return;
    }
    if (!selectedAd) return;

    // Priorité au companyId (créateur défini dans CompanyDashboard.js), puis fallbacks
    const recipientId =
      selectedAd.companyId ??
      selectedAd.company?.id ??
      selectedAd.company?.userId ??
      selectedAd.ownerId ??
      null;

    if (!recipientId) {
      setSendStatus({ type: 'error', text: "Destinataire introuvable pour cette annonce." });
      return;
    }
    if (!messageContent.trim()) {
      setSendStatus({ type: 'error', text: "Le message ne peut pas être vide." });
      return;
    }
    setSending(true);
    setSendStatus(null);
    try {
      const buildForm = () => {
        const f = new FormData();
        f.append('to', recipientId);
        f.append('from', currentUserId);
        f.append('advertisementId', (selectedAd.id || selectedAd._id));
        f.append('content', messageContent.trim());
        if (messageFile1) f.append('file1', messageFile1);
        if (messageFile2) f.append('file2', messageFile2);
        return f;
      };

      let sent = false, lastError = null, lastStatus = null;
      for (const ep of MESSAGE_ENDPOINTS) {
        try {
          const res = await axios.post(ep, buildForm(), { headers: { Authorization: `Bearer ${token}` } });
          if (res.status >= 200 && res.status < 300) { sent = true; setSendStatus({ type:'success', text:`Message envoyé via ${ep}.` }); break; }
        } catch (e) {
          lastError = e;
          lastStatus = e?.response?.status;
          if (lastStatus === 401 || lastStatus === 403) {
            setSendStatus({ type:'error', text: 'Non autorisé. Veuillez vous reconnecter.' });
            break;
          }
          if (lastStatus === 413) {
            setSendStatus({ type:'error', text: 'Fichier trop volumineux. Réduisez la taille ou changez de fichier.' });
            break;
          }
          if (lastStatus && lastStatus !== 404) break; // autres erreurs backend: sortir
          // 404: essayer l’endpoint suivant
        }
      }
      if (!sent) {
        setSendStatus({ type:'error', text:`Échec envoi (dernier code: ${lastStatus || '404'}).` });
      } else {
        setMessageContent('');
        setMessageFile1(null);
        setMessageFile2(null);
        if (fileInput1Ref.current) fileInput1Ref.current.value = '';
        if (fileInput2Ref.current) fileInput2Ref.current.value = '';
        // demande d'envoi d'un e-mail au destinataire (silencieuse si le backend ne supporte pas)
        try { sendEmailNotification(recipientId, messageContent.trim(), { advertisementId: selectedAd.id || selectedAd._id, adTitle: selectedAd.title }); } catch (e) { console.warn(e); }
      }
    } catch (e) {
      console.error(e);
      setSendStatus({ type: 'error', text: "Échec de l’envoi du message." });
    } finally {
      setSending(false);
    }
  };

  const clearFile1 = () => {
    setMessageFile1(null);
    if (fileInput1Ref.current) fileInput1Ref.current.value = '';
  };

  const clearFile2 = () => {
    setMessageFile2(null);
    if (fileInput2Ref.current) fileInput2Ref.current.value = '';
  };

  return (
    <div className="flex">
      <SidebarCompany />
      <main className="flex-1 p-0 ml-16 md:ml-64 min-h-screen">
        <div className="p-6">
          <NavbarCompany />
          <h1 className="text-3xl font-bold text-center mb-6">Listes des Techniciens</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* <input
              type="text"
              placeholder="Recherche (titre, description)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="p-2 border rounded w-full"
            /> */}
            {/* Champ Ville (inchangé) */}
            <div className="relative">
              <input
                type="text"
                placeholder="Ville"
                value={cityFilter}
                onChange={(e) => { setCityFilter(e.target.value); setCitySuggestionsVisible(true); setHighlightedIndex(-1); }}
                onFocus={() => setCitySuggestionsVisible(true)}
                onBlur={() => setTimeout(() => setCitySuggestionsVisible(false), 150)}
                onKeyDown={(e) => {
                  if (!combinedCitySuggestions.length) return;
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setCitySuggestionsVisible(true);
                    setHighlightedIndex(i => Math.min(i < 0 ? 0 : i + 1, combinedCitySuggestions.length - 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setHighlightedIndex(i => Math.max(i <= 0 ? 0 : i - 1, 0));
                  } else if (e.key === 'Enter') {
                    if (highlightedIndex >= 0 && highlightedIndex < combinedCitySuggestions.length) {
                      e.preventDefault();
                      const sel = combinedCitySuggestions[highlightedIndex];
                      setCityFilter(sel);
                      setCitySuggestionsVisible(false);
                      setHighlightedIndex(-1);
                    }
                  } else if (e.key === 'Escape') {
                    setCitySuggestionsVisible(false);
                    setHighlightedIndex(-1);
                  }
                }}
                className="p-2 border rounded w-full"
                aria-autocomplete="list"
                aria-haspopup="true"
              />
              {citySuggestionsVisible && filteredCitySuggestions.length > 0 && (
                <ul className="absolute z-50 mt-1 max-h-44 w-full overflow-auto rounded border bg-white shadow-lg text-sm">
                  {loadingCitySuggestions && (
                    <li className="px-3 py-2 text-xs text-gray-500">Recherche…</li>
                  )}
                  {combinedCitySuggestions.map((c, idx) => {
                    const count = cityCounts[c.toLowerCase()] || 0;
                    return (
                      <li
                        key={c}
                        onMouseDown={(ev) => { ev.preventDefault(); /* évite blur avant onClick */ }}
                        onMouseEnter={() => setHighlightedIndex(idx)}
                        onClick={() => { setCityFilter(c); setCitySuggestionsVisible(false); setHighlightedIndex(-1); }}
                        className={`cursor-pointer px-3 py-2 flex items-center justify-between ${highlightedIndex === idx ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'}`}
                        role="option"
                        aria-selected={highlightedIndex === idx}
                      >
                        <span className="truncate pr-2">{c}</span>
                        <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {count}
                        </span>
                      </li>
                    );
                  })}
                 </ul>
               )}
            </div>
            {/* Secteur : input avec suggestions locales (startsWith prioritaire) */}
            <div className="relative">
              <input
                type="text"
                placeholder="Secteur d'activités"
                value={sectorFilter}
                onChange={(e) => { setSectorFilter(e.target.value); setSectorSuggestionsVisible(true); setHighlightedSectorIndex(-1); }}
                onFocus={() => setSectorSuggestionsVisible(true)}
                onBlur={() => setTimeout(() => setSectorSuggestionsVisible(false), 150)}
                onKeyDown={(e) => {
                  if (!filteredSectorSuggestions.length) return;
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSectorSuggestionsVisible(true);
                    setHighlightedSectorIndex(i => Math.min(i < 0 ? 0 : i + 1, filteredSectorSuggestions.length - 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setHighlightedSectorIndex(i => Math.max(i <= 0 ? 0 : i - 1, 0));
                  } else if (e.key === 'Enter') {
                    if (highlightedSectorIndex >= 0 && highlightedSectorIndex < filteredSectorSuggestions.length) {
                      e.preventDefault();
                      const sel = filteredSectorSuggestions[highlightedSectorIndex];
                      setSectorFilter(sel);
                      setSectorSuggestionsVisible(false);
                      setHighlightedSectorIndex(-1);
                    }
                  } else if (e.key === 'Escape') {
                    setSectorSuggestionsVisible(false);
                    setHighlightedSectorIndex(-1);
                  }
                }}
                className="p-2 border rounded w-full"
                aria-autocomplete="list"
                aria-haspopup="true"
              />
              {sectorSuggestionsVisible && filteredSectorSuggestions.length > 0 && (
                <ul className="absolute z-50 mt-1 max-h-44 w-full overflow-auto rounded border bg-white shadow-lg text-sm">
                  {filteredSectorSuggestions.map((s, idx) => {
                    const count = sectorCounts[s.toLowerCase()] || 0;
                    return (
                      <li
                        key={s}
                        onMouseDown={(ev) => { ev.preventDefault(); }}
                        onMouseEnter={() => setHighlightedSectorIndex(idx)}
                        onClick={() => { setSectorFilter(s); setSectorSuggestionsVisible(false); setHighlightedSectorIndex(-1); }}
                        className={`cursor-pointer px-3 py-2 flex items-center justify-between ${highlightedSectorIndex === idx ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'}`}
                      >
                        <span className="truncate pr-2">{s}</span>
                        <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800">
                          {count}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Carte interactive : n'affiche que les éléments correspondant aux filtres/recherche */}
          <div className="mb-6 overflow-visible">
            <div style={{ borderRadius: 4 }} className="relative">
                {/* Overlay des suggestions, positionnée au-dessus de la carte */}
                {citySuggestionsVisible && combinedCitySuggestions.length > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      right: 8,
                      zIndex: 10000,            // z-index élevé pour être au-dessus de Leaflet
                      pointerEvents: 'auto',    // permettre les interactions
                      margin: '0 auto',
                      maxWidth: 960
                    }}
                  >
                    <ul className="max-h-52 overflow-auto rounded border bg-white shadow-2xl text-sm">
                      {loadingCitySuggestions && (
                        <li className="px-3 py-2 text-xs text-gray-500">Recherche…</li>
                      )}
                      {combinedCitySuggestions.map((c, idx) => {
                        const count = cityCounts[c.toLowerCase()] || 0;
                        return (
                          <li
                            key={c}
                            onMouseDown={(ev) => { ev.preventDefault(); /* évite blur avant onClick */ }}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            onClick={() => { setCityFilter(c); setCitySuggestionsVisible(false); setHighlightedIndex(-1); }}
                            className={`cursor-pointer px-3 py-2 flex items-center justify-between ${highlightedIndex === idx ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'}`}
                            role="option"
                            aria-selected={highlightedIndex === idx}
                          >
                            <span className="truncate pr-2">{c}</span>
                            <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                              {count}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                <MapSection entreprises={filtered} height={550} className="w-full" cityQuery={cityFilter} />
              </div>
            </div>

          {loading && <p className="text-center text-gray-600">Chargement des annonces…</p>}
          {err && <p className="text-center text-red-600">{err}</p>}

          {!loading && !err && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((ad) => {
                const normalized = {
                  ...ad,
                  companyId: ad.companyId || ad.company?.id || ad.company?.userId || ad.ownerId || null
                };
                return (
                  <div
                    key={normalized.id || normalized._id}
                    onClick={() => setSelectedAd(normalized)}
                    className="bg-white p-4 rounded-lg shadow-lg cursor-pointer transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl"
                  >
                    <h2 className="text-xl font-semibold">{ad.title || 'Sans titre'}</h2>
                    <p className="text-gray-600 line-clamp-3">{ad.description || 'Pas de description.'}</p>
                    <p className="text-sm text-gray-500">
                      {(ad.sector || 'Secteur N/C')} • {(ad.city || 'Ville N/C')}
                    </p>
                    <p className="text-sm text-gray-500">
                      {(ad.startingDate || 'Début N/C')} → {(ad.endingDate || 'Fin N/C')}
                    </p>
                    <p className="text-sm text-gray-500">Contrat : {ad.contractType || 'N/C'}</p>
                    {Array.isArray(ad.requiredSkills) && ad.requiredSkills.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-gray-700">Compétences requises:</p>
                        <ul className="text-xs text-gray-600 list-disc ml-4">
                          {ad.requiredSkills.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>
                    )}
                    {Array.isArray(ad.optionalSkills) && ad.optionalSkills.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-gray-700">Compétences optionnelles:</p>
                        <ul className="text-xs text-gray-600 list-disc ml-4">
                          {ad.optionalSkills.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-center col-span-full text-gray-600">
                  Aucune annonce ne correspond aux filtres.
                </p>
              )}
            </div>
          )}

          {/* Modal centré avec détails complets */}
          {selectedAd && (
            <div
              className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-3"
              onClick={() => { setSelectedAd(null); setSendStatus(null); setMessageContent(''); setMessageFile1(null); setMessageFile2(null); }}
            >
              <div
                className="bg-white w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl p-6 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedAd(null)}
                  className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                  aria-label="Fermer"
                >
                  ✕
                </button>

                <h2 className="text-2xl font-bold mb-2">{selectedAd.title || 'Sans titre'}</h2>
                <p className="text-gray-700 mb-4 whitespace-pre-line">{selectedAd.description || 'Pas de description.'}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700 mb-4">
                  <p><span className="font-semibold">Secteur:</span> {selectedAd.sector || 'N/C'}</p>
                  <p><span className="font-semibold">Ville:</span> {selectedAd.city || 'N/C'}</p>
                  <p><span className="font-semibold">Contrat:</span> {selectedAd.contractType || 'N/C'}</p>
                  <p><span className="font-semibold">Dates:</span> {(selectedAd.startingDate || 'Début N/C')} → {(selectedAd.endingDate || 'Fin N/C')}</p>
                  {selectedAd.reference && <p><span className="font-semibold">Référence:</span> {selectedAd.reference}</p>}
                  {selectedAd.company?.name && <p><span className="font-semibold">Entreprise:</span> {selectedAd.company.name}</p>}
                  {(selectedAd.salary || selectedAd.salaryMin || selectedAd.salaryMax) && (
                    <p>
                      <span className="font-semibold">Salaire:</span>{' '}
                      {selectedAd.salary
                        ? selectedAd.salary
                        : `${selectedAd.salaryMin ?? 'N/C'} - ${selectedAd.salaryMax ?? 'N/C'}`}
                    </p>
                  )}
                  {selectedAd.address && <p><span className="font-semibold">Adresse:</span> {selectedAd.address}</p>}
                  {selectedAd.postalCode && <p><span className="font-semibold">Code postal:</span> {selectedAd.postalCode}</p>}
                </div>

                {Array.isArray(selectedAd.requiredSkills) && selectedAd.requiredSkills.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-md font-semibold mb-1">Compétences requises</h3>
                    <ul className="list-disc ml-5 text-sm text-gray-700">
                      {selectedAd.requiredSkills.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                )}

                {Array.isArray(selectedAd.optionalSkills) && selectedAd.optionalSkills.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-md font-semibold mb-1">Compétences optionnelles</h3>
                    <ul className="list-disc ml-5 text-sm text-gray-700">
                      {selectedAd.optionalSkills.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                )}

                {/* Bloc envoi de message */}
                <div className="mt-6 border-t pt-4">
                  <h3 className="text-lg font-semibold mb-2">Envoyer un message</h3>
                  {(!token) && (
                    <p className="text-sm text-red-600 mb-2">
                      Connectez-vous pour contacter le posteur de l’annonce.
                    </p>
                  )}
                  <textarea
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    rows={4}
                    placeholder="Votre message..."
                    className="w-full p-3 border rounded-lg text-sm resize-y focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    disabled={!token || sending}
                  />
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">CV</label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,image/*"
                        onChange={(e) => setMessageFile1(e.target.files?.[0] || null)}
                        disabled={!token || sending}
                        ref={fileInput1Ref}
                        className="block w-full text-sm text-gray-700 file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                      />
                      {messageFile1 && (
                        <div className="mt-1 flex items-center justify-between text-xs text-gray-600">
                          <span>Fichier: {messageFile1.name} ({Math.round(messageFile1.size/1024)} Ko)</span>
                          <button
                            type="button"
                            onClick={clearFile1}
                            className="text-red-600 hover:underline"
                          >
                            Retirer
                          </button>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Lettre de motivation</label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,image/*"
                        onChange={(e) => setMessageFile2(e.target.files?.[0] || null)}
                        disabled={!token || sending}
                        ref={fileInput2Ref}
                        className="block w-full text-sm text-gray-700 file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                      />
                      {messageFile2 && (
                        <div className="mt-1 flex items-center justify-between text-xs text-gray-600">
                          <span>Fichier: {messageFile2.name} ({Math.round(messageFile2.size/1024)} Ko)</span>
                          <button
                            type="button"
                            onClick={clearFile2}
                            className="text-red-600 hover:underline"
                          >
                            Retirer
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  {sendStatus && (
                    <p className={`mt-2 text-sm ${sendStatus.type === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>
                      {sendStatus.text}
                    </p>
                  )}
                  <div className="mt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => { setSelectedAd(null); setSendStatus(null); setMessageContent(''); setMessageFile1(null); setMessageFile2(null); }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                      Fermer
                    </button>
                    <button
                      type="button"
                      onClick={handleSendMessage}
                      disabled={!token || sending}
                      className={`px-4 py-2 rounded-lg text-white ${sending ? 'bg-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700'} disabled:opacity-50`}
                    >
                      {sending ? 'Envoi...' : 'Envoyer'}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Ce message sera transmis à la personne qui a posté l’annonce.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
