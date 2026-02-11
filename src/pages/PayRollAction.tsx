import { useState } from 'react';
import { downloadPayrollPdf, sendPayrollByEmail } from '../services/api.pdf';

type Props = {
  employeeId: string;
  token: string;
  year: number;
  month: number;
};

export const PayrollActions = ({ employeeId, token, year, month }: Props) => {
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingMail, setLoadingMail] = useState(false);

  const handleDownload = async () => {
    setLoadingPdf(true);
    try {
      const { blob, filename } = await downloadPayrollPdf(
        employeeId,
        token,
        year,
        month
      );

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');

      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      alert(error.message);
    }
    setLoadingPdf(false);
  };

  const handleSendMail = async () => {
    setLoadingMail(true);

    try {
      await sendPayrollByEmail(employeeId, token, year, month);
      alert('Fiche de paie envoyée par mail ✅');
    } catch (error: any) {
      alert(error.message);
    }
    setLoadingMail(false);
  };

  return (
    <div className="flex gap-3">
      <button
        onClick={handleDownload}
        disabled={loadingPdf}
        className={`
    bg-blue-600
    text-white
    px-2
    py-2
    rounded
    flex
    items-center
    justify-center
    gap-2
    transition
    ${loadingPdf ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-700'}
  `}
      >
        {loadingPdf ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            Téléchargement...
          </>
        ) : (
          'Télécharger PDF'
        )}
      </button>

      <button
        onClick={handleSendMail}
        disabled={loadingMail}
        className={`
    bg-green-600
    text-white
    px-4
    py-2
    rounded
    flex
    items-center
    justify-center
    gap-2
    transition
    ${loadingMail ? 'opacity-60 cursor-not-allowed' : 'hover:bg-green-700'}
  `}
      >
        {loadingMail ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            en cours d’envoi...
          </>
        ) : (
          'envoyer l’email'
        )}
      </button>
    </div>
  );
};
