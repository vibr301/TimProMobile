import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Charger Leaflet via CDN si le module npm n'est pas installé
(function ensureLeaflet() {
  const cssHref = 'https://unpkg.com/leaflet/dist/leaflet.css';
  const jsSrc = 'https://unpkg.com/leaflet/dist/leaflet.js';

  if (!document.querySelector(`link[href="${cssHref}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssHref;
    document.head.appendChild(link);
  }

  if (!window.L && !document.querySelector(`script[src="${jsSrc}"]`)) {
    const s = document.createElement('script');
    s.src = jsSrc;
    s.defer = true;
    document.body.appendChild(s);
  }
})();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
