import { useState } from 'react';
import { reportCompanyPost } from '../../api/report';

export default function ReportButton({ postId }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await reportCompanyPost({ postId, reason, details });
      setMessage('Signalement envoyé. Merci.');
      setOpen(false);
      setReason('');
      setDetails('');
    } catch (e) {
      setMessage('Erreur lors de l’envoi du signalement.');
      console.error(e);
    }
  };

  return (
    <div>
      {message && <p className="text-sm text-gray-600">{message}</p>}
      <button className="text-red-600 underline" onClick={() => setOpen(true)}>
        Signaler
      </button>
      {open && (
        <form onSubmit={submit} className="p-3 border rounded bg-white shadow">
          <label className="block mb-2 text-sm">
            Raison
            <input
              className="block w-full border p-2"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ex: Contenu inapproprié"
              required
              minLength={3}
              maxLength={200}
            />
          </label>
          <label className="block mb-2 text-sm">
            Détails (optionnel)
            <textarea
              className="block w-full border p-2"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Ajoutez des précisions si nécessaire"
              maxLength={2000}
            />
          </label>
          <div className="flex gap-2">
            <button type="submit" className="bg-red-700 text-white px-3 py-1 rounded">
              Envoyer
            </button>
            <button type="button" className="px-3 py-1 border rounded" onClick={() => setOpen(false)}>
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
