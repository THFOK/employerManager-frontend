export const downloadPayrollPdf = async (
  employeeId: string,
  token: string,
  year?: number,
  month?: number
) => {
  const params = new URLSearchParams();

  if (year) params.append('year', String(year));
  if (month) params.append('month', String(month));

  const res = await fetch(
    `http://localhost:3000/api/template/employees/${employeeId}/payroll/pdf?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error('Erreur lors du téléchargement du PDF');
  }

  const blob = await res.blob();

  const disposition = res.headers.get('Content-Disposition');
  let filename = 'fiche-paie.pdf';

  if (disposition && disposition.includes('filename=')) {
    filename = disposition.split('filename=')[1].replace(/"/g, '');
  }

  return { blob, filename };
};

export const sendPayrollByEmail = async (
  employeeId: string,
  token: string,
  year?: number,
  month?: number
) => {
  const params = new URLSearchParams();

  if (year) params.append('year', String(year));
  if (month) params.append('month', String(month));

  const res = await fetch(
    `http://localhost:3000/api/template/employees/${employeeId}/payroll/email?${params.toString()}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error('Erreur lors de l’envoi du mail');
  }

  return await res.json();
};
