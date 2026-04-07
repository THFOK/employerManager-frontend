// src/components/MailSettings.tsx
import { useState } from 'react';

type Props = { token: string };

export const MailSettings = ({ token }: Props) => {
  const [mailUser, setMailUser] = useState('');
  const [mailPassword, setMailPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    if (!mailUser || !mailPassword) {
      alert('Remplis les deux champs');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        'http://localhost:3000/api/employers/mail-credentials',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ mailUser, mailPassword }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message);
      }

      setSuccess(true);
      setMailPassword(''); // On vide le champ mot de passe après sauvegarde
    } catch (error: any) {
      alert(error.message || 'Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 max-w-lg">
      <h2 className="text-xl font-semibold mb-2">Configuration email</h2>
      <p className="text-gray-500 text-sm mb-6">
        Les fiches de paie seront envoyées depuis votre boite Gmail. Renseignez
        votre adresse et votre{' '}
        <a
          href="https://myaccount.google.com/apppasswords"
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          mot de passe d'application Google
        </a>
        .
      </p>

      {success && (
        <p className="text-green-600 bg-green-50 px-4 py-2 rounded mb-4 text-sm">
          ✅ Identifiants sauvegardés avec succès
        </p>
      )}

      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Adresse Gmail
          </label>
          <input
            type="email"
            value={mailUser}
            onChange={(e) => setMailUser(e.target.value)}
            placeholder="vous@gmail.com"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe d'application Google
          </label>
          <input
            type="password"
            value={mailPassword}
            onChange={(e) => setMailPassword(e.target.value)}
            placeholder="xxxx xxxx xxxx xxxx"
            className="w-full border p-2 rounded"
          />
          <p className="text-xs text-gray-400 mt-1">
            Pas votre mot de passe Gmail normal.{' '}
            <a
              href="https://support.google.com/accounts/answer/185833"
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 underline"
            >
              Comment en créer un ?
            </a>
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={loading}
          className={`bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2 transition ${
            loading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-700'
          }`}
        >
          {loading ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Sauvegarde...
            </>
          ) : (
            'Sauvegarder'
          )}
        </button>
      </div>
    </div>
  );
};
