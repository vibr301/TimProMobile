import React, { useEffect, useRef, useState } from 'react';

// Configuration par défaut locale de la carte (centre + zoom)
export const DEFAULT_MAP = { center: [46.2276, 2.2137], zoom: 6 };

export default function CompanyMap({ entreprises = [], height = 600, cityList = [], cityQuery = '' }) {
  const mapRef = useRef(null);
  const containerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const geocodeCacheRef = useRef({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0); // permet de forcer la reconstruction des marqueurs (dev)

  const waitForLeaflet = (tries = 30, delay = 150) => new Promise((resolve) => {
    let i = 0;
    const loop = () => {
      i += 1;
      if (typeof window !== 'undefined' && window.L) return resolve(true);
      if (i >= tries) return resolve(false);
      setTimeout(loop, delay);
    };
    loop();
  });

  const geocodeCity = async (city) => {
    if (!city) return null;
    const key = city.trim().toLowerCase();
    if (geocodeCacheRef.current[key] !== undefined) return geocodeCacheRef.current[key];
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`;
      const r = await fetch(url, { headers: { 'Accept-Language': 'fr' } });
      const j = await r.json();
      if (Array.isArray(j) && j.length > 0) {
        const lat = parseFloat(j[0].lat), lng = parseFloat(j[0].lon);
        if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
          geocodeCacheRef.current[key] = { lat, lng };
          return { lat, lng };
        }
      }
    } catch (e) {
      // ignore
    }
    geocodeCacheRef.current[key] = null;
    return null;
  };

  // initialisation carte (once)
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      setError(null);
      const ok = await waitForLeaflet();
      if (!mounted) return;
      if (!ok) {
        setError('Leaflet non disponible (vérifier public/index.html)');
        setLoading(false);
        return;
      }
      const L = window.L;
      if (!containerRef.current) {
        setError('Conteneur de la carte introuvable');
        setLoading(false);
        return;
      }
      if (mapRef.current) { setLoading(false); return; }

      try {
        // utiliser la configuration partagée importée depuis CompanyDashboard
        const map = L.map(containerRef.current).setView(DEFAULT_MAP.center || [46.2276, 2.2137], DEFAULT_MAP.zoom || 6);
        mapRef.current = map;
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        markersLayerRef.current = (L.markerClusterGroup && typeof L.markerClusterGroup === 'function')
          ? L.markerClusterGroup()
          : new L.LayerGroup();
        map.addLayer(markersLayerRef.current);

        try { map.invalidateSize(); } catch (e) {}
        map.whenReady(() => { try { map.invalidateSize(); } catch(e){} });

        setLoading(false);
      } catch (e) {
        console.error(e);
        setError('Erreur initialisation carte');
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
      if (mapRef.current) {
        try { mapRef.current.remove(); } catch (e) {}
        mapRef.current = null;
      }
    };
  }, []);

  // build markers when entreprises change
  useEffect(() => {
    let cancelled = false;
    const L = window.L;
    if (!L || !mapRef.current || !markersLayerRef.current) return;

    (async () => {
      try {
        markersLayerRef.current.clearLayers();
      } catch (e) { /* ignore */ }

      const items = Array.isArray(entreprises) ? entreprises : [];
      console.debug('CompanyMap: réception entreprises, count=', items.length, ' reloadKey=', reloadKey);

      if (items.length === 0) {
        console.debug('CompanyMap: pas d\'annonces reçues pour affichage.');
      }

      const toNum = (v) => {
        if (v == null) return null;
        if (typeof v === 'number') return Number.isFinite(v) ? v : null;
        if (typeof v === 'string') {
          const s = v.trim();
          if (s === '') return null;
          const n = Number(s);
          return Number.isFinite(n) ? n : null;
        }
        if (typeof v === 'object' && v !== null) {
          if (typeof v.lat === 'number' && typeof v.lng === 'number') return null; // handled elsewhere
        }
        return null;
      };

      let added = 0;
      // Track des noms de villes déjà ajoutés par des marqueurs d'annonces (pour éviter doublons)
      const addedCityNames = new Set();

      for (const ad of items) {
        if (cancelled) return;
        // support multiple field names and string coords
        let lat = toNum(ad.lat);
        if (lat == null) lat = toNum(ad.latitude);
        if (lat == null && ad.location && typeof ad.location.lat !== 'undefined') lat = toNum(ad.location.lat);
        let lng = toNum(ad.lng);
        if (lng == null) lng = toNum(ad.longitude);
        if (lng == null && ad.location && typeof ad.location.lng !== 'undefined') lng = toNum(ad.location.lng);

        if ((lat == null || lng == null) && (ad.city || ad.ville)) {
          try {
            const geo = await geocodeCity(ad.city || ad.ville);
            if (geo) { lat = geo.lat; lng = geo.lng; }
            else console.warn('CompanyMap: géocodage introuvable pour ville:', ad.city || ad.ville, ad);
          } catch (gErr) {
            console.error('CompanyMap: erreur géocodage pour', ad.city || ad.ville, gErr, ad);
          }
        }
        if (lat == null || lng == null) {
          // log plus visible en dev lorsque des annonces sont ignorées
          console.warn('CompanyMap: annonce ignorée (pas de coordonnées) →', ad);
          continue;
        }
        try {
          const popupHtml = `<b>${escapeHtml(ad.title || ad.name || ad.titre || 'Annonce')}</b><br/>
            ${(ad.company?.name) ? escapeHtml(ad.company.name) : escapeHtml(ad.company || '')}<br/>
            ${(ad.sector || ad.secteur) ? escapeHtml(ad.sector || ad.secteur) : ''} ${(ad.city || ad.ville) ? '• ' + escapeHtml(ad.city || ad.ville) : ''}`;
          const marker = L.marker([lat, lng]).bindPopup(popupHtml);
          // help search plugin
          marker.feature = marker.feature || {}; marker.feature.properties = marker.feature.properties || {};
          // Nom utilisé par le contrôle de recherche : titre ou nom entreprise (+ ville si dispo)
          const markerName = (ad.title || ad.name || ad.titre || (ad.company?.name ? `${ad.company.name}` : 'Annonce')).toString();
          marker.feature.properties.name = markerName;
          marker.name = markerName;
          // mémoriser la ville (norm. en lower) si présente pour éviter d'ajouter ensuite un marqueur ville dupliqué
          const cityName = (ad.city || ad.ville || '').toString().trim();
          // stocker le nom de la ville dans les propriétés pour faciliter la recherche par ville
          marker.feature.properties.city = cityName;
          if (cityName) addedCityNames.add(cityName.toLowerCase());
          markersLayerRef.current.addLayer(marker);
          added += 1;
        } catch (err) {
          // ignore marker creation errors
          console.error('CompanyMap: erreur création marker pour annonce', ad, err);
        }
      }

      console.debug('CompanyMap: marqueurs ajoutés =', added);
      if (items.length > 0 && added === 0) {
        console.warn('CompanyMap: aucune annonce n\'a été ajoutée comme marqueur — vérifiez les champs lat/lng ou le géocodage.');
      }

      // add search control once if available
      try {
        if (L.Control && L.Control.Search && !mapRef.current._searchControlAdded) {
          const sc = new L.Control.Search({
            layer: markersLayerRef.current,
            propertyName: 'name',
            initial: false,
            zoom: 12,
            marker: false
          });
          mapRef.current.addControl(sc);
          mapRef.current._searchControlAdded = true;
        }
      } catch (e) { /* ignore */ }

      // --- Ajouter des marqueurs pour chaque ville fournie via cityList si non déjà couverte ---
      try {
        const citySet = new Set();
        if (Array.isArray(cityList)) {
          for (const c of cityList) {
            const s = (c || '').toString().trim();
            if (s) citySet.add(s);
          }
        }
        // aussi prendre les villes déjà présentes dans les données d'annonces (pour cohérence)
        for (const a of items) {
          const c = (a.city || a.ville || '').toString().trim();
          if (c) citySet.add(c);
        }

        for (const cityName of citySet) {
          if (cancelled) return;
          if (!cityName) continue;
          if (addedCityNames.has(cityName.toLowerCase())) continue; // déjà couvert par un marqueur d'annonce
          try {
            const geo = await geocodeCity(cityName);
            if (!geo) { console.warn('CompanyMap: géocodage introuvable pour ville (cityList):', cityName); continue; }
            const popupHtml = `<b>${escapeHtml(cityName)}</b>`;
            const marker = L.marker([geo.lat, geo.lng]).bindPopup(popupHtml);
            marker.feature = marker.feature || {}; marker.feature.properties = marker.feature.properties || {};
            marker.feature.properties.name = cityName;
            marker.name = cityName;
            markersLayerRef.current.addLayer(marker);
            added += 1;
            addedCityNames.add(cityName.toLowerCase());
          } catch (ge) {
            console.error('CompanyMap: erreur création marker ville pour', cityName, ge);
          }
        }
      } catch (e) { /* ignore errors adding city markers */ }

      // fit bounds
      try {
        if (markersLayerRef.current.getLayers().length > 0) {
          const group = L.featureGroup(markersLayerRef.current.getLayers());
          mapRef.current.fitBounds(group.getBounds(), { padding: [40, 40] });
        }
        try { mapRef.current.invalidateSize(); } catch (e) {}
      } catch (e) { /* ignore */ }
    })();

    return () => { cancelled = true; };
  }, [entreprises, reloadKey, cityList]);

  // Réagir à la recherche de ville externe (prop cityQuery)
  useEffect(() => {
    const L = window.L;
    if (!L || !mapRef.current || !markersLayerRef.current) return;
    const q = (cityQuery || '').toString().trim();
    if (!q) return;

    let cancelled = false;
    (async () => {
      try {
        // 1) chercher dans les marqueurs existants (nom ou city)
        let found = null;
        try {
          const layers = (markersLayerRef.current.getLayers) ? markersLayerRef.current.getLayers() : [];
          for (const layer of layers) {
            if (cancelled) return;
            const name = (layer.feature?.properties?.name || layer.name || '').toString().toLowerCase();
            const city = (layer.feature?.properties?.city || '').toString().toLowerCase();
            if (!name && !city) continue;
            if (name.includes(q.toLowerCase()) || city.includes(q.toLowerCase())) {
              found = layer;
              break;
            }
          }
        } catch (e) { /* ignore */ }

        // Si trouvé : centrer et ouvrir popup
        if (found) {
          try {
            const ll = found.getLatLng();
            mapRef.current.setView(ll, Math.max(DEFAULT_MAP.zoom, 12));
            try { found.openPopup && found.openPopup(); } catch(e){}
            return;
          } catch (e) { /* ignore */ }
        }

        // 2) fallback : géocoder via Nominatim
        try {
          const geo = await geocodeCity(q);
          if (cancelled) return;
          if (geo && mapRef.current) {
            // supprimer ancien marqueur temporaire s'il existe
            try {
              if (mapRef.current._tempSearchMarker) {
                mapRef.current.removeLayer(mapRef.current._tempSearchMarker);
                mapRef.current._tempSearchMarker = null;
              }
            } catch (ex) {}

            const m = L.marker([geo.lat, geo.lng], { opacity: 0.95 }).addTo(mapRef.current);
            try { m.bindPopup(`<b>${escapeHtml(q)}</b>`).openPopup(); } catch(e){}
            mapRef.current._tempSearchMarker = m;
            mapRef.current.setView([geo.lat, geo.lng], Math.max(DEFAULT_MAP.zoom, 12));
          }
        } catch (err) {
          // ignore geocode errors
        }
      } finally {
        // noop
      }
    })();

    return () => { cancelled = true; };
  }, [cityQuery]);

  // small helper to avoid XSS in popups
  const escapeHtml = (str) => {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  return (
    <div className="bg-transparent min-h-screen">
      <div className="flex">
        <main className="flex-1 p-0">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl font-semibold">Carte des techniciens</h2>
              {/* <button onClick={() => setReloadKey(k => k + 1)} className="ml-4 px-3 py-1 bg-gray-200 rounded text-sm">Rafraîchir la carte</button> */}
              {/* <span className="ml-4 text-sm text-gray-500">debug: {Array.isArray(entreprises) ? entreprises.length : 0} annonces</span> */}
            </div>
            {loading && <div className="text-sm text-gray-600 mb-2">Chargement de la carte…</div>}
            {error && <div className="text-sm text-red-600 mb-2">{error}</div>}

            <div id="company-map" ref={containerRef} style={{ minHeight: `${height}px`, width: '100%' }} />
          </div>
        </main>
      </div>
    </div>
  );
}
