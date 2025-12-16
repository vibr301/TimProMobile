import React, { useEffect, useState, useRef } from 'react';
import NavbarCompany from './NavbarCompany';
import axios from 'axios';
import SidebarCompany from "./SidebarCompany";

const resolvedDefaultHost = (() => {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const origin = window.location.origin;
    if (/:(3000)(\/|$)/.test(origin)) return origin.replace(':3000', ':5000');
    return origin;
  }
  return 'http://localhost:5000';
})();
const apiBase = (process.env.REACT_APP_HOST || resolvedDefaultHost).replace(/\/+$/, '');

export default function CompanyMessages() {
  const storedUser = JSON.parse(localStorage.getItem('user'));
  const token = storedUser?.token;
  const companyId = storedUser?.user?.id;

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [replyContent, setReplyContent] = useState('');
  const [replyFile1, setReplyFile1] = useState(null);
  const [replyFile2, setReplyFile2] = useState(null);
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);
  const file1Ref = useRef(null);
  const file2Ref = useRef(null);

  useEffect(() => {
    if (!token || !companyId) {
      setErr("Authentification requise.");
      setLoading(false);
      return;
    }
    fetchInbox();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, companyId]);

  const INBOX_ENDPOINTS = [
    `${apiBase}/message/inbox`,
    `${apiBase}/messages/inbox`,
    `${apiBase}/messages`,
    `${apiBase}/message/list`
  ];

  const fetchInbox = async () => {
    setLoading(true);
    let data = null;
    for (const url of INBOX_ENDPOINTS) {
      try {
        const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}` } });
        const raw = Array.isArray(res.data)
          ? res.data
          : (Array.isArray(res.data?.items) ? res.data.items : null);
        if (raw) { data = raw; break; }
      } catch (e) {
        if (e?.response?.status && e.response.status !== 404) {
          setErr(`Erreur ${e.response.status} sur ${url}`);
          break;
        }
      }
    }
    if (!data) {
      setErr("Aucun endpoint inbox trouvé.");
      setMessages([]);
    } else {
      setMessages(data.map(m => ({
        ...m,
        fromId: m.fromId || m.from?.id || m.senderId || null,
        toId: m.toId || m.to?.id || m.recipientId || null
      })));
    }
    setLoading(false);
  };

  const MESSAGE_SEND_ENDPOINTS = [
    `${apiBase}/message/send`,
    `${apiBase}/messages/send`,
    `${apiBase}/message/create`,
    `${apiBase}/messages`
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
      subject: meta.subject || `Nouvelle réponse${meta.adTitle ? ` — ${meta.adTitle}` : ''}`,
      body: content,
      meta
    };
    for (const url of EMAIL_ENDPOINTS) {
      try {
        const res = await axios.post(url, payload, { headers: { Authorization: `Bearer ${token}` } });
        if (res.status >= 200 && res.status < 300) return;
      } catch (e) {
        const st = e?.response?.status;
        if (st && st !== 404) break;
      }
    }
    console.warn('sendEmailNotification (reply): aucun endpoint trouvé pour notification e-mail');
  };

  const handleReply = async () => {
    if (!token) {
      setSendStatus({ type: 'error', text: "Non connecté." });
      return;
    }
    if (!selectedMsg) return;
    if (!replyContent.trim()) {
      setSendStatus({ type: 'error', text: "Message vide." });
      return;
    }
    const recipientId = selectedMsg.fromId;
    if (!recipientId) {
      setSendStatus({ type: 'error', text: "Auteur du message introuvable." });
      return;
    }
    setSending(true);
    setSendStatus(null);

    const form = new FormData();
    form.append('to', recipientId);
    form.append('from', companyId);
    if (selectedMsg.advertisementId) form.append('advertisementId', selectedMsg.advertisementId);
    form.append('content', replyContent.trim());
    if (replyFile1) form.append('file1', replyFile1);
    if (replyFile2) form.append('file2', replyFile2);

    let sent = false;
    let lastErr = null;
    for (const ep of MESSAGE_SEND_ENDPOINTS) {
      try {
        const res = await axios.post(ep, form, { headers: { Authorization: `Bearer ${token}` } });
        if (res.status >= 200 && res.status < 300) {
          sent = true;
          setSendStatus({ type: 'success', text: `Réponse envoyée (${ep}).` });
          setReplyContent('');
          setReplyFile1(null);
          setReplyFile2(null);
          if (file1Ref.current) file1Ref.current.value = '';
          if (file2Ref.current) file2Ref.current.value = '';
          // notifier par e-mail l'expéditeur du message
          try { await sendEmailNotification(recipientId, replyContent.trim(), { advertisementId: selectedMsg.advertisementId, adTitle: selectedMsg.adTitle }); } catch(e){ console.warn(e); }
          break;
        }
      } catch (e) {
        lastErr = e;
        if (e?.response?.status && e.response.status !== 404) break;
      }
    }
    if (!sent) {
      setSendStatus({ type: 'error', text: `Échec envoi (dernier code: ${lastErr?.response?.status || '404'}).` });
    }
    setSending(false);
  };

  return (
    <div className="flex">
      <SidebarCompany />
      <main className="flex-1 p-0 ml-16 md:ml-64 min-h-screen">
        <div className="p-6 bg-gray-100 min-h-screen">
          <NavbarCompany />
          <h1 className="text-3xl font-bold text-center mb-6">Messagerie Entreprise</h1>

          {loading && <p className="text-center text-gray-600">Chargement des messages…</p>}
          {err && !loading && <p className="text-center text-red-600">{err}</p>}

          {!loading && !err && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {messages.map(msg => (
                <div
                  key={msg.id || msg._id}
                  onClick={() => setSelectedMsg(msg)}
                  className="bg-white p-4 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition"
                >
                  <h2 className="font-semibold text-gray-800 mb-1">
                    De: {msg.from?.name || msg.from?.email || msg.fromId || 'Inconnu'}
                  </h2>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {msg.content || '—'}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : 'Date N/C'}
                  </p>
                  {msg.advertisementId && (
                    <p className="text-xs text-gray-500">Annonce: {msg.advertisementId}</p>
                  )}
                </div>
              ))}
              {messages.length === 0 && (
                <p className="text-center col-span-full text-gray-600">
                  Aucun message reçu.
                </p>
              )}
            </div>
          )}

          {selectedMsg && (
            <div
              className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-3"
              onClick={() => { setSelectedMsg(null); setSendStatus(null); setReplyContent(''); setReplyFile1(null); setReplyFile2(null); }}
            >
              <div
                className="bg-white w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl p-6 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedMsg(null)}
                  className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                  aria-label="Fermer"
                >
                  ✕
                </button>

                <h2 className="text-2xl font-bold mb-2">Message reçu</h2>
                <p className="text-sm text-gray-700 mb-4">
                  <span className="font-semibold">De:</span> {selectedMsg.from?.name || selectedMsg.from?.email || selectedMsg.fromId || 'Inconnu'}
                </p>
                <div className="bg-gray-50 border rounded p-3 text-sm text-gray-700 whitespace-pre-line mb-4">
                  {selectedMsg.content || '—'}
                </div>

                <h3 className="text-lg font-semibold mb-2">Répondre</h3>
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  rows={4}
                  placeholder="Votre réponse..."
                  className="w-full p-3 border rounded-lg text-sm resize-y focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  disabled={!token || sending}
                />
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Pièce jointe 1</label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,image/*"
                      ref={file1Ref}
                      onChange={(e) => setReplyFile1(e.target.files?.[0] || null)}
                      disabled={!token || sending}
                      className="block w-full text-sm text-gray-700 file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                    />
                    {replyFile1 && (
                      <div className="mt-1 flex items-center justify-between text-xs text-gray-600">
                        <span>{replyFile1.name} ({Math.round(replyFile1.size/1024)} Ko)</span>
                        <button
                          type="button"
                          onClick={() => { setReplyFile1(null); if (file1Ref.current) file1Ref.current.value=''; }}
                          className="text-red-600 hover:underline"
                        >Retirer</button>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Pièce jointe 2</label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,image/*"
                      ref={file2Ref}
                      onChange={(e) => setReplyFile2(e.target.files?.[0] || null)}
                      disabled={!token || sending}
                      className="block w-full text-sm text-gray-700 file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                    />
                    {replyFile2 && (
                      <div className="mt-1 flex items-center justify-between text-xs text-gray-600">
                        <span>{replyFile2.name} ({Math.round(replyFile2.size/1024)} Ko)</span>
                        <button
                          type="button"
                          onClick={() => { setReplyFile2(null); if (file2Ref.current) file2Ref.current.value=''; }}
                          className="text-red-600 hover:underline"
                        >Retirer</button>
                      </div>
                    )}
                  </div>
                </div>

                {sendStatus && (
                  <p className={`mt-2 text-sm ${sendStatus.type === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {sendStatus.text}
                  </p>
                )}

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => { setSelectedMsg(null); setSendStatus(null); setReplyContent(''); setReplyFile1(null); setReplyFile2(null); }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                  >
                    Fermer
                  </button>
                  <button
                    type="button"
                    onClick={handleReply}
                    disabled={!token || sending}
                    className={`px-4 py-2 rounded-lg text-white ${sending ? 'bg-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700'} disabled:opacity-50`}
                  >
                    {sending ? 'Envoi...' : 'Envoyer'}
                  </button>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Votre réponse sera envoyée à l’expéditeur du message.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
